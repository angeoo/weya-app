import "server-only"
import { getDb } from "@/lib/mongo"
import { hashToken } from "@/lib/security"
import { updateUserStats } from "@/lib/user-service"
import { sendEmail } from "@/lib/mailer"
import { confirmationTemplate, cancellationTemplate } from "@/lib/email"
import { ADMIN_EMAIL } from "@/lib/config"
import type { AdminAction, Reservation } from "@/types/reservation"

// Admin operations. Deliberately NOT a "use server" module: these functions are only reachable
// through the token-protected /api/reservations/{confirm,cancel} routes, never from the browser.

type StoredReservation = Reservation & { _id: import("mongodb").ObjectId }

/** Matches a reservation by the hash of its admin token (plain tokens are never stored). */
const tokenFilter = (token: string) => ({ admin_token_hash: hashToken(token) })

export async function findReservationByToken(token: string) {
  const db = await getDb()
  return db.collection<StoredReservation>("reservations").findOne(tokenFilter(token))
}

export type AdminActionResult =
  | { ok: true; reservation: StoredReservation }
  | { ok: false; reason: "not_found" | "already_processed"; reservation?: StoredReservation | null }

/**
 * Atomically moves a pending reservation to confirmed/cancelled. The status filter in the same
 * update guarantees a request is processed once, even if the admin clicks twice.
 */
export async function processReservation(
  token: string,
  action: AdminAction,
  cancellationReason?: string,
): Promise<AdminActionResult> {
  const db = await getDb()
  const col = db.collection<StoredReservation>("reservations")
  const now = new Date()

  const update =
    action === "confirm"
      ? { status: "confirmed" as const, confirmed_at: now, confirmed_by: "admin", updated_at: now }
      : {
          status: "cancelled" as const,
          cancelled_at: now,
          cancelled_by: "admin",
          cancellation_reason: cancellationReason || undefined,
          updated_at: now,
        }

  const reservation = await col.findOneAndUpdate(
    { ...tokenFilter(token), status: "pending" },
    { $set: update },
    { returnDocument: "after" },
  )

  if (!reservation) {
    const existing = await col.findOne(tokenFilter(token))
    return { ok: false, reason: existing ? "already_processed" : "not_found", reservation: existing }
  }

  // Stats were incremented when the request was created: undo them on cancellation
  if (action === "cancel") {
    await updateUserStats(reservation.user_id, reservation.total_price, false)
  }

  const language = reservation.language === "en" ? "en" : "fr"
  const emailProps = {
    name: reservation.name,
    email: reservation.email,
    event_date: reservation.event_date,
    location: reservation.location,
    guests: reservation.guests,
    formula: reservation.formula,
    reservation_id: reservation._id.toString(),
    total_price: reservation.total_price,
  }
  const template =
    action === "confirm"
      ? confirmationTemplate(emailProps, language)
      : cancellationTemplate({ ...emailProps, cancellation_reason: cancellationReason }, language)

  await sendEmail({
    to: [reservation.email],
    subject: template.subject,
    html: template.html,
    replyTo: ADMIN_EMAIL,
    tag: action === "confirm" ? "confirmation" : "cancellation",
  })

  return { ok: true, reservation }
}
