import "server-only"
import { C, SANS, SERIF, FONTS_HREF, esc, escMultiline, formatDate, formatPrice } from "@/lib/brand"
import type { Reservation } from "@/types/reservation"

// Server-rendered pages for the admin confirm/cancel links. Same identity as the site and emails.

const STATUS_LABELS: Record<Reservation["status"], string> = {
  pending: "En attente",
  confirmed: "Confirmée",
  cancelled: "Annulée",
  completed: "Terminée",
}

/** Escaped label/value rows describing a reservation. */
export function reservationRows(r: Reservation, withStatus = false): [string, string][] {
  const rows: [string, string][] = [
    ["Client", esc(r.name)],
    ["Email", `<a href="mailto:${esc(r.email)}">${esc(r.email)}</a>`],
  ]
  if (r.phone) rows.push(["Téléphone", `<a href="tel:${esc(r.phone.replace(/\s/g, ""))}">${esc(r.phone)}</a>`])
  rows.push(
    ["Expérience", esc(r.formula)],
    ["Date", formatDate(r.event_date, "fr")],
    ["Convives", esc(r.guests)],
    ["Lieu", esc(r.location)],
    ["Total estimé", r.total_price > 0 ? formatPrice(r.total_price, "fr") : "Sur devis"],
  )
  if (r.message) rows.push(["Message", escMultiline(r.message)])
  if (withStatus) rows.push(["Statut", STATUS_LABELS[r.status] ?? esc(r.status)])
  if (r.cancellation_reason) rows.push(["Motif", escMultiline(r.cancellation_reason)])
  return rows
}

interface PageOptions {
  status?: number
  title: string
  eyebrow: string
  /** Escaped HTML. */
  heading: string
  /** Escaped HTML. */
  intro?: string
  rows?: [string, string][]
  /** Trusted HTML (forms, buttons) built by the routes with escaped values. */
  actions?: string
  tone?: "default" | "success" | "danger"
}

export function adminPage({ status = 200, title, eyebrow, heading, intro, rows, actions, tone = "default" }: PageOptions) {
  const accent = tone === "danger" ? C.danger : tone === "success" ? C.bronze : C.bronze
  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>${esc(title)} · Weya Privé</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="${FONTS_HREF}" rel="stylesheet">
  <style>
    *{box-sizing:border-box}
    body{margin:0;background:${C.cream};color:${C.espresso};font-family:${SANS};font-weight:300;-webkit-font-smoothing:antialiased}
    .wrap{max-width:640px;margin:0 auto;padding:40px 16px 56px}
    .card{background:${C.ivory}}
    .brand{display:block;text-align:center;padding:34px 24px 28px;border-bottom:1px solid ${C.sand};font-family:${SERIF};font-size:22px;letter-spacing:7px;text-transform:uppercase;color:${C.espresso};text-decoration:none}
    .body{padding:40px 36px 44px}
    .eyebrow{margin:0 0 14px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:${accent}}
    h1{margin:0;font-family:${SERIF};font-weight:400;font-size:34px;line-height:1.15}
    .rule{width:48px;height:1px;background:${C.taupe};margin:22px 0 0}
    .intro{margin:22px 0 0;font-size:15px;line-height:1.7;color:${C.stone}}
    table{width:100%;border-collapse:collapse;margin-top:30px;border-top:1px solid ${C.sand}}
    th,td{padding:13px 0;border-bottom:1px solid ${C.sand};text-align:left;vertical-align:top}
    th{width:34%;padding-right:16px;font-weight:400;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${C.bronze}}
    td{font-size:15px;line-height:1.5}
    td a{color:${C.espresso}}
    .actions{margin-top:36px}
    form{margin:0}
    label{display:block;margin-bottom:10px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:${C.bronze}}
    textarea{width:100%;min-height:96px;padding:12px;border:1px solid ${C.sand};font:inherit;font-size:15px;color:${C.espresso};resize:vertical}
    textarea:focus{outline:none;border-color:${C.espresso}}
    .buttons{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}
    .btn{display:inline-block;padding:15px 28px;border:1px solid ${C.espresso};font:inherit;font-size:12px;font-weight:400;letter-spacing:3px;text-transform:uppercase;text-decoration:none;cursor:pointer;background:${C.ivory};color:${C.espresso}}
    .btn:hover{background:${C.espresso};color:${C.ivory}}
    .btn-solid{background:${C.espresso};color:${C.ivory}}
    .btn-solid:hover{background:${C.bronze};border-color:${C.bronze}}
    .btn-danger{background:${C.danger};border-color:${C.danger};color:${C.ivory}}
    .btn-danger:hover{background:${C.espresso};border-color:${C.espresso}}
    .note{margin:18px 0 0;font-size:13px;line-height:1.6;color:${C.stone}}
    .footer{margin-top:24px;text-align:center;font-size:12px;color:${C.stone}}
    @media (max-width:520px){.body{padding:32px 22px 36px}h1{font-size:28px}th{width:40%}.btn{width:100%;text-align:center}}
  </style>
</head>
<body>
  <main class="wrap">
    <div class="card">
      <span class="brand"><img src="/images/weya-logo.png" width="68" height="60" alt="" style="display:block;margin:0 auto 14px">Weya Privé</span>
      <div class="body">
        <p class="eyebrow">${esc(eyebrow)}</p>
        <h1>${heading}</h1>
        <div class="rule"></div>
        ${intro ? `<p class="intro">${intro}</p>` : ""}
        ${
          rows && rows.length
            ? `<table>${rows.map(([label, value]) => `<tr><th scope="row">${esc(label)}</th><td>${value}</td></tr>`).join("")}</table>`
            : ""
        }
        ${actions ? `<div class="actions">${actions}</div>` : ""}
      </div>
    </div>
    <p class="footer">Espace de gestion des réservations · lien personnel, ne pas transférer</p>
  </main>
</body>
</html>`

  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      // Pages reached through secret links: never cache, index, leak the URL or allow framing
      "Cache-Control": "no-store, max-age=0",
      "X-Robots-Tag": "noindex, nofollow",
      "Referrer-Policy": "no-referrer",
      "X-Frame-Options": "DENY",
      "Content-Security-Policy":
        "default-src 'none'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
    },
  })
}
