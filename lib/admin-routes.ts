import "server-only"
import { adminPage, reservationRows } from "@/lib/admin-page"
import { findReservationByToken, processReservation } from "@/lib/reservation-admin"
import { getClientIp, isSameOrigin, rateLimit } from "@/lib/security"
import { adminTokenSchema, cancellationReasonSchema } from "@/lib/validation"
import { esc } from "@/lib/brand"
import type { AdminAction, Reservation } from "@/types/reservation"

// Admin link flow:
//   GET  → read-only page describing the request, with a form (mail scanners that pre-open links
//          can no longer confirm or cancel anything by themselves)
//   POST → same-origin, rate-limited, atomic status change + email to the client

const DEFAULT_REASON = "Indisponibilité du chef"
const PATHS: Record<AdminAction, string> = {
  confirm: "/api/reservations/confirm",
  cancel: "/api/reservations/cancel",
}

const invalidLink = (status = 404) =>
  adminPage({
    status,
    title: "Lien invalide",
    eyebrow: "Lien invalide",
    heading: "Ce lien n'est pas valide",
    intro: "Le lien est incomplet ou ne correspond à aucune demande. Utilisez le lien reçu dans l'email de notification.",
    tone: "danger",
  })

const tooManyRequests = () =>
  adminPage({
    status: 429,
    title: "Trop de tentatives",
    eyebrow: "Trop de tentatives",
    heading: "Merci de patienter",
    intro: "Trop de requêtes ont été envoyées depuis votre connexion. Réessayez dans quelques minutes.",
    tone: "danger",
  })

const alreadyProcessed = (reservation: Reservation) =>
  adminPage({
    status: 409,
    title: "Demande déjà traitée",
    eyebrow: "Demande déjà traitée",
    heading: `Cette demande est déjà ${reservation.status === "cancelled" ? "annulée" : "traitée"}`,
    intro: "Aucune action supplémentaire n'a été effectuée.",
    rows: reservationRows(reservation, true),
    actions: contactButtons(reservation),
  })

function contactButtons(r: Reservation) {
  return `<div class="buttons">
    <a class="btn" href="mailto:${esc(r.email)}">Écrire au client</a>
    ${r.phone ? `<a class="btn" href="tel:${esc(r.phone.replace(/\s/g, ""))}">Appeler le client</a>` : ""}
  </div>`
}

function confirmForm(token: string) {
  return `<form method="post" action="${PATHS.confirm}">
    <input type="hidden" name="token" value="${esc(token)}">
    <div class="buttons">
      <button type="submit" class="btn btn-solid">Confirmer la réservation</button>
      <a class="btn" href="${PATHS.cancel}?token=${encodeURIComponent(token)}">Plutôt annuler</a>
    </div>
    <p class="note">Le client recevra automatiquement un email de confirmation.</p>
  </form>`
}

function cancelForm(token: string) {
  return `<form method="post" action="${PATHS.cancel}">
    <input type="hidden" name="token" value="${esc(token)}">
    <label for="reason">Motif communiqué au client</label>
    <textarea id="reason" name="reason" maxlength="500">${esc(DEFAULT_REASON)}</textarea>
    <div class="buttons">
      <button type="submit" class="btn btn-danger">Annuler la réservation</button>
      <a class="btn" href="${PATHS.confirm}?token=${encodeURIComponent(token)}">Plutôt confirmer</a>
    </div>
    <p class="note">Le client recevra automatiquement un email d'annulation et la date sera libérée.</p>
  </form>`
}

export async function handleAdminGet(request: Request, action: AdminAction) {
  const parsed = adminTokenSchema.safeParse(new URL(request.url).searchParams.get("token"))
  if (!parsed.success) return invalidLink(400)
  const token = parsed.data

  if (!(await rateLimit("admin:view", getClientIp(request.headers), 60, 10 * 60))) return tooManyRequests()

  const reservation = await findReservationByToken(token)
  if (!reservation) return invalidLink()
  if (reservation.status !== "pending") return alreadyProcessed(reservation)

  return action === "confirm"
    ? adminPage({
        title: "Confirmer la réservation",
        eyebrow: "Demande en attente",
        heading: `Confirmer la réservation de ${esc(reservation.name)} ?`,
        intro: "Vérifiez les informations ci-dessous avant de confirmer.",
        rows: reservationRows(reservation),
        actions: confirmForm(token),
      })
    : adminPage({
        title: "Annuler la réservation",
        eyebrow: "Demande en attente",
        heading: `Annuler la réservation de ${esc(reservation.name)} ?`,
        intro: "Vous pouvez adapter le motif transmis au client.",
        rows: reservationRows(reservation),
        actions: cancelForm(token),
        tone: "danger",
      })
}

export async function handleAdminPost(request: Request, action: AdminAction) {
  if (!isSameOrigin(request)) return invalidLink(403)
  if (!(await rateLimit("admin:act", getClientIp(request.headers), 20, 10 * 60))) return tooManyRequests()

  const form = await request.formData().catch(() => null)
  const parsedToken = adminTokenSchema.safeParse(form?.get("token"))
  if (!parsedToken.success) return invalidLink(400)

  let reason: string | undefined
  if (action === "cancel") {
    const parsedReason = cancellationReasonSchema.safeParse(form?.get("reason") ?? "")
    reason = parsedReason.success && parsedReason.data ? parsedReason.data : DEFAULT_REASON
  }

  const result = await processReservation(parsedToken.data, action, reason)
  if (!result.ok) {
    return result.reservation ? alreadyProcessed(result.reservation) : invalidLink()
  }

  const r = result.reservation
  return action === "confirm"
    ? adminPage({
        title: "Réservation confirmée",
        eyebrow: "Réservation confirmée",
        heading: "C'est confirmé",
        intro: `Un email de confirmation a été envoyé à ${esc(r.name)}.`,
        rows: reservationRows(r),
        actions: contactButtons(r),
        tone: "success",
      })
    : adminPage({
        title: "Réservation annulée",
        eyebrow: "Réservation annulée",
        heading: "La réservation est annulée",
        intro: `Un email d'annulation a été envoyé à ${esc(r.name)}. La date est de nouveau disponible.`,
        rows: reservationRows(r),
        actions: contactButtons(r),
        tone: "danger",
      })
}
