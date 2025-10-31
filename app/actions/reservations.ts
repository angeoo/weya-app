"use server"

import { Resend } from "resend"
import { getDb } from "@/lib/mongo"
import { findOrCreateUser, updateUserStats } from "@/lib/user-service"
import {
  pendingReservationTemplate,
  adminNotificationTemplate,
  confirmationTemplate,
  cancellationTemplate,
} from "@/lib/email"
import type { CreateReservationData, Reservation, AdminActionData } from "@/types/reservation"
import { ObjectId } from "mongodb"
import { serializeForClient } from "@/utils/mongo-serialize"
import { ADMIN_EMAIL, ADMIN_EMAILS, RESEND_FROM, fromAddress, debugLog } from "@/lib/config"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function createReservation(data: CreateReservationData) {
  try {
    debugLog("createReservation:start", { email: data.email, name: data.name, guests: data.guests })
    // Find or create user
    const user = await findOrCreateUser({
      email: data.email,
      name: data.name,
      phone: data.phone,
    });
    debugLog("createReservation:user", { userId: user._id?.toString(), email: user.email })

    // Calculate total price based on formula and guests
    const totalPrice = calculatePrice(data.formula, data.guests);

    // Create reservation object
    const reservation: Omit<Reservation, "_id"> = {
      // User Reference
      user_id: user._id!.toString(),
      user_email: user.email,
      // Duplicate details for convenience/emails
      name: data.name,
      email: data.email,

      // Event Details
      event_date: data.event_date,
      date: data.event_date,
      time_slot: data.time_slot ?? "all-day",
      location: data.location,
      guests: data.guests,
      formula: data.formula,
      message: data.message,

      // Reservation Management
      status: "pending",
      confirmation_token: new ObjectId().toString(),

      // Pricing
      total_price: totalPrice,
      currency: "EUR",

      // Metadata
      language: data.language,
      source: "website",
      created_at: new Date(),
      updated_at: new Date(),
    };

    // Insert reservation into MongoDB
    const db = await getDb();
    debugLog("createReservation:inserting")
    const result = await db.collection("reservations").insertOne(reservation);
    debugLog("createReservation:inserted", { insertedId: result.insertedId?.toString?.() })

    if (!result.insertedId) {
      console.error("Database error: Failed to insert reservation");
      return { success: false, message: "Erreur lors de la création de la réservation" };
    }

    const insertedReservation = { ...reservation, _id: result.insertedId.toString() }

    // Update user stats on creation (counts this pending reservation)
    await updateUserStats(user._id!.toString(), totalPrice, true)
    debugLog("createReservation:userStatsUpdated", { userId: user._id?.toString(), totalPrice })

    // Send confirmation email to client
    const clientEmailTemplate = pendingReservationTemplate(
      {
        name: data.name,
        email: data.email,
        event_date: data.event_date,
        location: data.location,
        guests: data.guests,
        formula: data.formula,
        message: data.message,
        reservation_id: insertedReservation._id,
        confirmation_token: reservation.confirmation_token,
        total_price: totalPrice,
      },
      data.language,
    )

    try {
      debugLog("Sending pending email to client", { to: data.email, from: RESEND_FROM })
      const result = await resend.emails.send({
        from: fromAddress(),
        to: [data.email],
        subject: clientEmailTemplate.subject,
        html: clientEmailTemplate.html,
        replyTo: ADMIN_EMAIL,
      })
      debugLog("Client email sent", result)
    } catch (err) {
      debugLog("Client email failed", err)
    }

    // Send notification email to admin with user history
    const userReservations = await db
      .collection("reservations")
      .find({ user_email: data.email })
      .sort({ created_at: -1 })
      .limit(5)
      .toArray()
    debugLog("createReservation:fetchedUserReservations", { count: userReservations.length })

    const adminEmailTemplate = adminNotificationTemplate({
      name: data.name,
      email: data.email,
      event_date: data.event_date,
      location: data.location,
      guests: data.guests,
      formula: data.formula,
      message: data.message,
      reservation_id: insertedReservation._id,
      confirmation_token: reservation.confirmation_token,
      total_price: totalPrice,
      user_stats: {
        // Reflect the increment we just applied
        total_reservations: (user.total_reservations ?? 0) + 1,
        total_spent: (user.total_spent ?? 0) + totalPrice,
        recent_reservations: userReservations.length,
      },
    })

    try {
      debugLog("Sending admin notification", { to: ADMIN_EMAILS, from: RESEND_FROM })
      const result = await resend.emails.send({
        from: fromAddress(),
        to: ADMIN_EMAILS,
        subject: adminEmailTemplate.subject,
        html: adminEmailTemplate.html,
        replyTo: data.email,
      })
      debugLog("Admin email sent", result)
    } catch (err) {
      debugLog("Admin email failed", err)
    }

    const response = serializeForClient({
      success: true,
      reservation_id: insertedReservation._id,
      user_id: user._id?.toString(),
      message:
        data.language === "fr"
          ? "Votre demande de réservation a été envoyée avec succès ! Vous recevrez une confirmation sous 24h."
          : "Your reservation request has been sent successfully! You will receive confirmation within 24h.",
    });
    debugLog("createReservation:success", response)
    return response
  } catch (error) {
    console.error("[actions] Error creating reservation", error)
    return {
      success: false,
      message:
        data.language === "fr"
          ? "Une erreur est survenue. Veuillez réessayer."
          : "An error occurred. Please try again.",
    }
  }
}

export async function confirmReservation(data: AdminActionData) {
  try {
    debugLog("confirmReservation:start", { reservation_id: data.reservation_id, token: data.confirmation_token })
    const db = await getDb()

    // Find reservation
    const match = data.reservation_id
      ? { _id: new ObjectId(data.reservation_id), status: "pending" }
      : { confirmation_token: data.confirmation_token, status: "pending" };

    const reservation = await db.collection("reservations").findOne(match)

    if (!reservation) {
      return { success: false, message: "Réservation non trouvée ou déjà traitée" }
    }

    // Update reservation status
    const updateResult = await db.collection("reservations").updateOne(
      data.reservation_id
        ? { _id: new ObjectId(data.reservation_id) }
        : { confirmation_token: data.confirmation_token },
      {
        $set: {
          status: "confirmed",
          confirmed_at: new Date(),
          confirmed_by: "admin",
          admin_notes: data.admin_notes,
          updated_at: new Date(),
        },
      },
    )

    if (updateResult.modifiedCount === 0) {
      return { success: false, message: "Erreur lors de la confirmation" }
    }

    // Stats were incremented at creation; do not increment again here

    // Send confirmation email to client
    const emailTemplate = confirmationTemplate(
      {
        name: reservation.name,
        email: reservation.email,
        event_date: reservation.event_date,
        location: reservation.location,
        guests: reservation.guests,
        formula: reservation.formula,
        message: reservation.message,
        reservation_id: reservation._id.toString(),
        confirmation_token: reservation.confirmation_token,
        total_price: reservation.total_price,
      },
      reservation.language as "fr" | "en",
    )

    try {
      debugLog("Sending confirmation email to client", { to: reservation.email, from: RESEND_FROM })
      const sent = await resend.emails.send({
        from: fromAddress(),
        to: [reservation.email],
        subject: emailTemplate.subject,
        html: emailTemplate.html,
        replyTo: ADMIN_EMAIL,
      })
      debugLog("Confirmation email sent", sent)
    } catch (err) {
      debugLog("Confirmation email failed", err)
    }

    const response = serializeForClient({
      success: true,
      message: "Réservation confirmée avec succès",
      reservation: { ...reservation, status: "confirmed" },
    });
    debugLog("confirmReservation:success", { id: reservation._id?.toString?.() })
    return response
  } catch (error) {
    console.error("Error confirming reservation:", error)
    return { success: false, message: "Erreur serveur" }
  }
}

export async function cancelReservation(data: AdminActionData) {
  try {
    debugLog("cancelReservation:start", { reservation_id: data.reservation_id, token: data.confirmation_token })
    const db = await getDb()

    // Find reservation
    const match = data.reservation_id
      ? { _id: new ObjectId(data.reservation_id), status: "pending" }
      : { confirmation_token: data.confirmation_token, status: "pending" };
    const reservation = await db.collection("reservations").findOne(match)

    if (!reservation) {
      return { success: false, message: "Réservation non trouvée ou déjà traitée" }
    }

    // Update reservation status
    const updateResult = await db.collection("reservations").updateOne(
      data.reservation_id
        ? { _id: new ObjectId(data.reservation_id) }
        : { confirmation_token: data.confirmation_token },
      {
        $set: {
          status: "cancelled",
          cancelled_at: new Date(),
          cancelled_by: "admin",
          cancellation_reason: data.cancellation_reason,
          admin_notes: data.admin_notes,
          updated_at: new Date(),
        },
      },
    )

    if (updateResult.modifiedCount === 0) {
      return { success: false, message: "Erreur lors de l'annulation" }
    }

    // Reverse user stats since we incremented them at creation
    await updateUserStats(reservation.user_id, reservation.total_price, false)

    // Send cancellation email to client
    const emailTemplate = cancellationTemplate(
      {
        name: reservation.name,
        email: reservation.email,
        event_date: reservation.event_date,
        location: reservation.location,
        guests: reservation.guests,
        formula: reservation.formula,
        message: reservation.message,
        reservation_id: reservation._id.toString(),
        confirmation_token: reservation.confirmation_token,
        total_price: reservation.total_price,
        cancellation_reason: data.cancellation_reason,
      },
      reservation.language as "fr" | "en",
    )

    try {
      debugLog("Sending cancellation email to client", { to: reservation.email, from: RESEND_FROM })
      const sent = await resend.emails.send({
        from: fromAddress(),
        to: [reservation.email],
        subject: emailTemplate.subject,
        html: emailTemplate.html,
        replyTo: ADMIN_EMAIL,
      })
      debugLog("Cancellation email sent", sent)
    } catch (err) {
      debugLog("Cancellation email failed", err)
    }

    const response = serializeForClient({
      success: true,
      message: "Réservation annulée avec succès",
      reservation: { ...reservation, status: "cancelled" },
    });
    debugLog("cancelReservation:success", { id: reservation._id?.toString?.() })
    return response
  } catch (error) {
    console.error("Error cancelling reservation:", error)
    return { success: false, message: "Erreur serveur" }
  }
}

export async function getAvailableDates() {
  try {
    // Get all confirmed reservations from MongoDB
    const db = await getDb()
    const reservations = await db
      .collection("reservations")
      .find({
        status: "confirmed",
        event_date: { $gte: new Date().toISOString().split("T")[0] },
      })
      .project({ event_date: 1, guests: 1 })
      .toArray()

    // Calculate unavailable dates (assuming max capacity per day)
    const MAX_GUESTS_PER_DAY = 50 // Adjust based on chef's capacity
    const unavailableDates = new Set<string>()

    // Group by date and sum guests
    const dateGuestCount: Record<string, number> = {}
    reservations.forEach((reservation) => {
      const date = reservation.event_date
      dateGuestCount[date] = (dateGuestCount[date] || 0) + reservation.guests
    })

    // Mark dates as unavailable if they exceed capacity
    Object.entries(dateGuestCount).forEach(([date, totalGuests]) => {
      if (totalGuests >= MAX_GUESTS_PER_DAY) {
        unavailableDates.add(date)
      }
    })

    return {
      success: true,
      unavailableDates: Array.from(unavailableDates),
      dateGuestCount,
    }
  } catch (error) {
    console.error("Error getting available dates:", error)
    return { success: false, unavailableDates: [] }
  }
}

function calculatePrice(formula: string, guests: number): number {
  let basePrice = 50 // Prix par défaut

  // Brunch formulas
  if (formula.includes("Brunch Cocktail") || formula.includes("55€") || formula.includes("€55")) {
    basePrice = 55
  } else if (
    formula.includes("Brunch Traditionnel") ||
    formula.includes("Traditional Brunch") ||
    formula.includes("65€") ||
    formula.includes("€65")
  ) {
    basePrice = 65
  }
  // Menu formulas
  else if (
    formula.includes("Menu Découverte") && (formula.includes("95€") || formula.includes("€95")) ||
    (formula.includes("Discovery Menu") && (formula.includes("€95") || formula.includes("95€")))
  ) {
    basePrice = 95
  } else if (
    formula.includes("Menu Premium") ||
    formula.includes("Premium Menu")
  ) {
    if (formula.includes("145€") || formula.includes("€145")) basePrice = 145
    else if (formula.includes("120€") || formula.includes("€120")) basePrice = 120
    else basePrice = 145
  } else if (
    formula.includes("Menu de Mariage") || formula.includes("Wedding Menu") ||
    formula.includes("250€") || formula.includes("€250")
  ) {
    basePrice = 250
  } else if (
    formula.includes("Cocktail Dînatoire") || formula.includes("Cocktail Dinner") ||
    formula.includes("100€") || formula.includes("€100")
  ) {
    basePrice = 100
  }
  // Cocktail formulas
  else if (
    formula.includes("Bar Découverte") ||
    formula.includes("Discovery Bar") ||
    formula.includes("38€") ||
    formula.includes("€38")
  ) {
    basePrice = 38
  } else if (
    formula.includes("Bar Plaisir") ||
    formula.includes("Pleasure Bar") ||
    formula.includes("50€") ||
    formula.includes("€50")
  ) {
    basePrice = 50
  } else if (
    formula.includes("Bar Premium") ||
    formula.includes("Premium Bar") ||
    formula.includes("100€") ||
    formula.includes("€100")
  ) {
    basePrice = 100
  } else if (
    formula.includes("Sans Alcool") ||
    formula.includes("Alcohol-free") ||
    formula.includes("22€") ||
    formula.includes("€22")
  ) {
    basePrice = 22
  }
  // Wine pairing
  else if (formula.includes("Accords") || formula.includes("Pairing")) {
    basePrice = 40 // Prix moyen entre 30€ et 50€
  }

  return basePrice * guests
}
