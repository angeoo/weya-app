"use server"

// Every export of a "use server" module is a public endpoint callable from any browser.
// Keep this file limited to what the public booking form needs; admin actions live in
// lib/reservation-admin.ts behind token-protected API routes.

import { headers } from "next/headers"
import { getDb } from "@/lib/mongo"
import { findOrCreateUser, updateUserStats } from "@/lib/user-service"
import { pendingReservationTemplate, adminNotificationTemplate } from "@/lib/email"
import { sendEmail } from "@/lib/mailer"
import { generateToken, hashToken, getClientIp, rateLimit } from "@/lib/security"
import { reservationInputSchema } from "@/lib/validation"
import { getOffers, offerLabel, estimateTotal } from "@/lib/offers"
import { content } from "@/data/content"
import { ADMIN_EMAIL, ADMIN_EMAILS } from "@/lib/config"
import type { CreateReservationData, CreateReservationResult, Reservation } from "@/types/reservation"

const ACTIVE_STATUSES = ["pending", "confirmed", "completed"]

const messages = {
  fr: {
    success: "Votre demande de réservation a été envoyée avec succès ! Vous recevrez une réponse sous 24 h.",
    invalid: "Certaines informations sont invalides. Merci de vérifier le formulaire.",
    minGuests: (n: number) => `Cette formule nécessite au minimum ${n} convives.`,
    dateTaken: "Cette date est déjà réservée. Merci de choisir une autre date ou de nous contacter.",
    tooMany: "Trop de demandes envoyées. Merci de réessayer plus tard ou de nous contacter directement.",
    generic: "Une erreur est survenue. Veuillez réessayer.",
  },
  en: {
    success: "Your booking request has been sent! You will receive a reply within 24 hours.",
    invalid: "Some information is invalid. Please check the form.",
    minGuests: (n: number) => `This package requires at least ${n} guests.`,
    dateTaken: "This date is already booked. Please choose another date or contact us.",
    tooMany: "Too many requests sent. Please try again later or contact us directly.",
    generic: "An error occurred. Please try again.",
  },
}

export async function createReservation(input: CreateReservationData): Promise<CreateReservationResult> {
  const lang = input?.language === "en" ? "en" : "fr"
  const m = messages[lang]

  // 1. Validate and normalise everything coming from the browser
  const parsed = reservationInputSchema.safeParse(input)
  if (!parsed.success) {
    return { success: false, message: m.invalid }
  }
  const data = parsed.data

  // 2. Honeypot: bots fill the hidden field. Pretend success so they don't adapt.
  if (data.website) {
    // Logged so a browser autofill filling the field (real client silently dropped) shows up in logs
    console.warn("[reservations] honeypot triggered, request dropped")
    return { success: true, message: m.success }
  }

  // 3. Resolve the offer from the trusted catalogue (prices are never taken from the client)
  const offer = getOffers(content[lang]).find((o) => o.slug === data.formula)
  if (!offer) {
    return { success: false, message: m.invalid }
  }
  const withOption = data.withOption && !!offer.option
  if (data.guests < offer.minGuests) {
    return { success: false, message: m.minGuests(offer.minGuests) }
  }

  try {
    // 4. Rate limiting: per IP and per email address
    const ip = getClientIp(await headers())
    const allowed =
      (await rateLimit("reservation:ip", ip, 5, 60 * 60)) &&
      (await rateLimit("reservation:email", data.email, 3, 24 * 60 * 60))
    if (!allowed) {
      return { success: false, message: m.tooMany }
    }

    const db = await getDb()
    const reservations = db.collection<Omit<Reservation, "_id">>("reservations")

    // 5. One event per day (also enforced by the partial unique index date_1_time_slot_1_active)
    const taken = await reservations.findOne(
      { event_date: data.event_date, status: { $in: ACTIVE_STATUSES as Reservation["status"][] } },
      { projection: { _id: 1 } },
    )
    if (taken) {
      return { success: false, message: m.dateTaken }
    }

    const user = await findOrCreateUser({ email: data.email, name: data.name, phone: data.phone })
    const totalPrice = estimateTotal(offer, withOption, data.guests)
    const formula = offerLabel(offer, withOption)
    const adminToken = generateToken()
    const now = new Date()

    const reservation: Omit<Reservation, "_id"> = {
      user_id: user._id!.toString(),
      user_email: user.email,
      name: data.name,
      email: data.email,
      phone: data.phone,
      event_date: data.event_date,
      date: data.event_date,
      time_slot: "all-day",
      location: data.location,
      guests: data.guests,
      formula,
      formula_slug: offer.slug,
      with_option: withOption,
      message: data.message,
      status: "pending",
      admin_token_hash: hashToken(adminToken),
      total_price: totalPrice,
      currency: "EUR",
      language: lang,
      source: "website",
      created_at: now,
      updated_at: now,
    }

    const result = await reservations.insertOne(reservation)
    const reservationId = result.insertedId.toString()

    await updateUserStats(user._id!.toString(), totalPrice, true)

    // 6. Emails (failures are logged, the request itself is saved either way)
    const emailProps = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      event_date: data.event_date,
      location: data.location,
      guests: data.guests,
      formula,
      message: data.message,
      reservation_id: reservationId,
      admin_token: adminToken,
      total_price: totalPrice,
    }

    const clientEmail = pendingReservationTemplate({ ...emailProps, admin_token: undefined }, lang)
    const pendingSent = await sendEmail({
      to: [data.email],
      subject: clientEmail.subject,
      html: clientEmail.html,
      replyTo: ADMIN_EMAIL,
      tag: "pending",
    })

    const recentCount = await reservations.countDocuments({ user_email: data.email })
    const adminEmail = adminNotificationTemplate({
      ...emailProps,
      user_stats: {
        total_reservations: (user.total_reservations ?? 0) + 1,
        total_spent: (user.total_spent ?? 0) + totalPrice,
        recent_reservations: recentCount,
      },
    })
    const adminSent = await sendEmail({
      to: ADMIN_EMAILS,
      subject: adminEmail.subject,
      html: adminEmail.html,
      replyTo: data.email,
      tag: "admin-notification",
    })

    // Delivery outcome kept on the request, so silent email failures can be spotted in the database
    await reservations.updateOne(
      { _id: result.insertedId },
      {
        $set: {
          "email_status.pending": pendingSent ? "sent" : "failed",
          "email_status.admin": adminSent ? "sent" : "failed",
        },
      },
    )

    // Only a message goes back to the browser: no ids, no user data
    return { success: true, message: m.success }
  } catch (error) {
    // Unique index race: someone booked the same date between the check and the insert
    if ((error as { code?: number })?.code === 11000) {
      return { success: false, message: m.dateTaken }
    }
    console.error("[reservations] create failed", error instanceof Error ? error.message : error)
    return { success: false, message: m.generic }
  }
}

/** Dates already taken (one event per day). Returns dates only, never reservation details. */
export async function getAvailableDates() {
  try {
    const db = await getDb()
    const dates: string[] = await db.collection("reservations").distinct("event_date", {
      status: { $in: ACTIVE_STATUSES },
      event_date: { $gte: new Date().toISOString().split("T")[0] },
    })
    return { success: true, unavailableDates: dates }
  } catch (error) {
    console.error("[reservations] available dates failed", error instanceof Error ? error.message : error)
    return { success: false, unavailableDates: [] as string[] }
  }
}
