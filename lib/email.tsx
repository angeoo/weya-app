import "server-only"
import { content as siteContent } from "@/data/content"
import { C, SANS, SERIF, FONTS_HREF, esc, escMultiline, siteUrl, formatDate, formatPrice } from "@/lib/brand"

interface EmailTemplateProps {
  name: string
  email: string
  phone?: string
  event_date: string
  location: string
  guests: number
  formula: string
  message?: string
  reservation_id: string
  /** Plain admin link token, only used by the admin notification. */
  admin_token?: string
  total_price: number
}

interface AdminEmailProps extends EmailTemplateProps {
  user_stats?: {
    total_reservations: number
    total_spent: number
    recent_reservations: number
  }
}

interface CancellationEmailProps extends EmailTemplateProps {
  cancellation_reason?: string
}

/* ------------------------------------------------------------------ */
/* Shared layout — mirrors the site identity (white & beige, serif)   */
/* Email-safe: table layout + inline styles, web fonts with fallbacks */
/* ------------------------------------------------------------------ */

const eyebrow = (text: string) =>
  `<p style="margin:0 0 14px;font-family:${SANS};font-size:11px;letter-spacing:3px;text-transform:uppercase;color:${C.bronze};">${text}</p>`

const heading = (text: string) =>
  `<h1 style="margin:0;font-family:${SERIF};font-size:32px;line-height:1.2;font-weight:400;color:${C.espresso};">${text}</h1>
   <div style="width:48px;height:1px;background:${C.taupe};margin:22px 0 0;line-height:1px;font-size:1px;">&nbsp;</div>`

const paragraph = (html: string) =>
  `<p style="margin:22px 0 0;font-family:${SANS};font-size:15px;line-height:1.7;color:${C.stone};">${html}</p>`

const sectionTitle = (text: string) =>
  `<p style="margin:36px 0 12px;font-family:${SANS};font-size:11px;letter-spacing:3px;text-transform:uppercase;color:${C.bronze};">${text}</p>`

/** Two-column label / value rows separated by hairlines. Values must already be escaped. */
const detailsTable = (rows: [string, string][]) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-top:1px solid ${C.sand};">
    ${rows
      .map(
        ([label, value]) => `<tr>
      <td valign="top" style="padding:13px 16px 13px 0;border-bottom:1px solid ${C.sand};width:34%;font-family:${SANS};font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${C.bronze};">${label}</td>
      <td valign="top" style="padding:13px 0;border-bottom:1px solid ${C.sand};font-family:${SANS};font-size:15px;line-height:1.5;color:${C.espresso};">${value}</td>
    </tr>`,
      )
      .join("")}
  </table>`

const highlight = (label: string, value: string, note?: string) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:28px;background:${C.cream};">
    <tr><td style="padding:24px 28px;">
      <p style="margin:0;font-family:${SANS};font-size:11px;letter-spacing:3px;text-transform:uppercase;color:${C.bronze};">${label}</p>
      <p style="margin:8px 0 0;font-family:${SERIF};font-size:30px;line-height:1.2;font-variant-numeric:lining-nums;color:${C.espresso};">${value}</p>
      ${note ? `<p style="margin:8px 0 0;font-family:${SANS};font-size:13px;line-height:1.6;color:${C.stone};">${note}</p>` : ""}
    </td></tr>
  </table>`

const button = (href: string, label: string, variant: "solid" | "outline" = "solid") => {
  const solid = variant === "solid"
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="display:inline-table;margin:6px;">
    <tr><td style="background:${solid ? C.espresso : C.ivory};border:1px solid ${C.espresso};">
      <a href="${href}" style="display:inline-block;padding:15px 30px;font-family:${SANS};font-size:12px;letter-spacing:3px;text-transform:uppercase;text-decoration:none;color:${solid ? C.ivory : C.espresso};">${label}</a>
    </td></tr>
  </table>`
}

const numberedSteps = (steps: string[]) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    ${steps
      .map(
        (step, i) => `<tr>
      <td valign="top" style="width:44px;padding:8px 0;font-family:${SERIF};font-size:24px;line-height:1;color:${C.bronze};">${String(i + 1).padStart(2, "0")}</td>
      <td valign="top" style="padding:10px 0;font-family:${SANS};font-size:15px;line-height:1.6;color:${C.stone};">${step}</td>
    </tr>`,
      )
      .join("")}
  </table>`

const layout = ({
  language,
  preheader,
  body,
  footerNote,
}: {
  language: "fr" | "en"
  preheader: string
  body: string
  footerNote?: string
}) => {
  const contact = siteContent[language].contact
  const tagline = siteContent[language].footer.tagline
  return `<!DOCTYPE html>
<html lang="${language}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light only">
    <link href="${FONTS_HREF}" rel="stylesheet">
    <title>Weya Privé</title>
  </head>
  <body style="margin:0;padding:0;background:${C.cream};">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${preheader}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.cream};">
      <tr><td align="center" style="padding:32px 12px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${C.ivory};">
          <tr><td align="center" style="padding:36px 32px 30px;border-bottom:1px solid ${C.sand};">
            <a href="${siteUrl()}" style="text-decoration:none;font-family:${SERIF};font-size:22px;letter-spacing:7px;text-transform:uppercase;color:${C.espresso};">
              <img src="${siteUrl()}/images/weya-logo.png" width="68" height="60" alt="" style="display:block;margin:0 auto 14px;border:0;width:68px;height:60px;">
              Weya Privé
            </a>
          </td></tr>
          <tr><td style="padding:44px 40px 48px;">
            ${body}
          </td></tr>
        </table>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">
          <tr><td align="center" style="padding:28px 24px 8px;font-family:${SANS};font-size:12px;line-height:1.8;color:${C.stone};">
            ${footerNote ? `${footerNote}<br/>` : ""}
            <a href="mailto:${contact.email}" style="color:${C.bronze};text-decoration:none;">${contact.email}</a>
            &nbsp;·&nbsp;
            <a href="tel:${contact.phone.replace(/\s/g, "")}" style="color:${C.bronze};text-decoration:none;">${contact.phone}</a>
            &nbsp;·&nbsp;
            <a href="${contact.instagramUrl}" style="color:${C.bronze};text-decoration:none;">Instagram ${contact.instagram}</a><br/>
            ${tagline}
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`
}

/* ------------------------------------------------------------------ */
/* Client — request received                                          */
/* ------------------------------------------------------------------ */

export const pendingReservationTemplate = (props: EmailTemplateProps, language: "fr" | "en") => {
  const copy = {
    fr: {
      subject: "Votre demande de réservation · Weya Privé",
      preheader: "Nous avons bien reçu votre demande. Réponse sous 24 h.",
      eyebrow: "Demande reçue",
      title: `Merci, ${esc(props.name)}`,
      message:
        "Nous avons bien reçu votre demande de réservation. La cheffe l'étudie et revient vers vous <strong>sous 24 h</strong> pour la confirmer ou l'ajuster avec vous.",
      details: "Votre demande",
      date: "Date",
      location: "Lieu",
      guests: "Convives",
      formula: "Expérience",
      message_label: "Votre message",
      total: "Total estimé",
      totalNote: "Montant indicatif hors frais de déplacement, confirmé avec vous selon le menu final.",
      quote: "Sur devis",
      quoteNote: "Nous revenons vers vous avec un devis personnalisé.",
      payment:
        "Pour confirmer votre réservation, un acompte de 50 % du montant vous sera demandé, à régler par PayPal à l'adresse <strong>sarahweya@yahoo.fr</strong>.",
      next: "Prochaines étapes",
      steps: [
        "La cheffe étudie votre demande et vos préférences.",
        "Vous recevez une confirmation, ou une proposition d'ajustement, sous 24 h.",
        "Nous finalisons ensemble le menu et les derniers détails.",
      ],
      travel:
        "Frais de déplacement : offerts jusqu'à 15 km, puis selon la distance (voir le barème). Aucun frais supplémentaire ne sera appliqué sans vous avoir été communiqué avant confirmation.",
      travelLink: "voir le barème",
      cta: "Découvrir nos expériences",
      signature: "Avec gourmandise,<br/>L'équipe Weya Privé",
      footerNote: "Une question ? Répondez simplement à cet email.",
    },
    en: {
      subject: "Your booking request · Weya Privé",
      preheader: "We have received your request. Reply within 24 hours.",
      eyebrow: "Request received",
      title: `Thank you, ${esc(props.name)}`,
      message:
        "We have received your booking request. The chef is reviewing it and will get back to you <strong>within 24 hours</strong> to confirm or adjust it with you.",
      details: "Your request",
      date: "Date",
      location: "Location",
      guests: "Guests",
      formula: "Experience",
      message_label: "Your message",
      total: "Estimated total",
      totalNote: "Indicative amount excluding travel fees, confirmed with you based on the final menu.",
      quote: "On quotation",
      quoteNote: "We will get back to you with a personalised quote.",
      payment:
        "To confirm your booking, a 50% deposit will be requested, payable via PayPal to <strong>sarahweya@yahoo.fr</strong>.",
      next: "Next steps",
      steps: [
        "The chef reviews your request and preferences.",
        "You receive a confirmation, or a suggested adjustment, within 24 hours.",
        "Together we finalise the menu and the last details.",
      ],
      travel:
        "Travel fees: free up to 15 km, then based on distance (see the rates). No additional fee will be applied without being communicated to you before confirmation.",
      travelLink: "see the rates",
      cta: "Discover our experiences",
      signature: "With warm regards,<br/>The Weya Privé team",
      footerNote: "A question? Simply reply to this email.",
    },
  }
  const t = copy[language]

  const rows: [string, string][] = [
    [t.formula, esc(props.formula)],
    [t.date, formatDate(props.event_date, language)],
    [t.guests, esc(props.guests)],
    [t.location, esc(props.location)],
  ]
  if (props.message) rows.push([t.message_label, escMultiline(props.message)])

  const body = `
    ${eyebrow(t.eyebrow)}
    ${heading(t.title)}
    ${paragraph(t.message)}
    ${sectionTitle(t.details)}
    ${detailsTable(rows)}
    ${
      props.total_price > 0
        ? highlight(t.total, formatPrice(props.total_price, language), t.totalNote)
        : highlight(t.total, t.quote, t.quoteNote)
    }
    ${paragraph(t.payment)}
    ${paragraph(
      t.travel.replace(
        t.travelLink,
        `<a href="${siteUrl()}/experiences#deplacement" style="color:${C.espresso};">${t.travelLink}</a>`,
      ),
    )}
    ${sectionTitle(t.next)}
    ${numberedSteps(t.steps)}
    <div style="margin-top:36px;text-align:center;">${button(`${siteUrl()}/experiences`, t.cta, "outline")}</div>
    ${paragraph(t.signature)}
  `

  return {
    subject: t.subject,
    html: layout({ language, preheader: t.preheader, body, footerNote: t.footerNote }),
  }
}

/* ------------------------------------------------------------------ */
/* Admin — new request to process                                     */
/* ------------------------------------------------------------------ */

export const adminNotificationTemplate = (props: AdminEmailProps) => {
  const baseUrl = siteUrl()
  const token = encodeURIComponent(props.admin_token ?? "")
  const confirmUrl = `${baseUrl}/api/reservations/confirm?token=${token}`
  const cancelUrl = `${baseUrl}/api/reservations/cancel?token=${token}`
  const priceLabel = props.total_price > 0 ? formatPrice(props.total_price, "fr") : "Sur devis"

  const rows: [string, string][] = [
    ["Client", esc(props.name)],
    ["Email", `<a href="mailto:${esc(props.email)}" style="color:${C.espresso};">${esc(props.email)}</a>`],
  ]
  if (props.phone)
    rows.push([
      "Téléphone",
      `<a href="tel:${esc(props.phone.replace(/\s/g, ""))}" style="color:${C.espresso};">${esc(props.phone)}</a>`,
    ])
  rows.push(
    ["Expérience", esc(props.formula)],
    ["Date", formatDate(props.event_date, "fr")],
    ["Convives", esc(props.guests)],
    ["Lieu", esc(props.location)],
  )
  if (props.message) rows.push(["Message", escMultiline(props.message)])

  const stats = props.user_stats
  const isReturning = stats ? stats.total_reservations > 1 : false
  const statsBlock = stats
    ? `${sectionTitle(isReturning ? "Client fidèle" : "Nouveau client")}
       ${detailsTable([
         ["Demandes", esc(stats.total_reservations)],
         ["Montant cumulé", formatPrice(stats.total_spent, "fr")],
         ["Demandes récentes", esc(stats.recent_reservations)],
       ])}`
    : ""

  const body = `
    ${eyebrow("Nouvelle demande de réservation")}
    ${heading(`${esc(props.name)}`)}
    ${paragraph(`${esc(props.formula)}<br/>${formatDate(props.event_date, "fr")} · ${esc(props.guests)} convives`)}
    ${highlight("Total estimé", priceLabel, "Hors frais de déplacement : à calculer selon la distance et à communiquer au client avant confirmation.")}
    ${sectionTitle("Détails")}
    ${detailsTable(rows)}
    ${statsBlock}
    <div style="margin-top:40px;text-align:center;">
      ${button(confirmUrl, "Confirmer", "solid")}
      ${button(cancelUrl, "Annuler", "outline")}
    </div>
    <p style="margin:20px 0 0;text-align:center;font-family:${SANS};font-size:13px;line-height:1.6;color:${C.stone};">
      Le client reçoit automatiquement un email de confirmation ou d'annulation.<br/>
      Répondez à cet email pour écrire directement au client.
    </p>
    <p style="margin:24px 0 0;text-align:center;font-family:${SANS};font-size:11px;letter-spacing:1px;color:${C.stone};">Réf. ${esc(props.reservation_id)}</p>
  `

  return {
    subject: `Nouvelle demande · ${props.name} · ${new Date(props.event_date).toLocaleDateString("fr-FR", { timeZone: "UTC" })} (${priceLabel})`,
    html: layout({ language: "fr", preheader: `${esc(props.formula)} · ${esc(props.guests)} convives`, body }),
  }
}

/* ------------------------------------------------------------------ */
/* Client — reservation confirmed                                     */
/* ------------------------------------------------------------------ */

export const confirmationTemplate = (props: EmailTemplateProps, language: "fr" | "en") => {
  const copy = {
    fr: {
      subject: "Votre réservation est confirmée · Weya Privé",
      preheader: "Bonne nouvelle : votre expérience Weya Privé est confirmée.",
      eyebrow: "Réservation confirmée",
      title: `C'est confirmé, ${esc(props.name)}`,
      message:
        "Excellente nouvelle ! Votre réservation est confirmée. Nous avons hâte de vous faire vivre une expérience culinaire d'exception.",
      details: "Votre réservation",
      date: "Date",
      location: "Lieu",
      guests: "Convives",
      formula: "Expérience",
      total: "Total confirmé",
      totalNote: "Hors frais de déplacement éventuels, communiqués avec vous au préalable.",
      quote: "Sur devis",
      next: "Prochaines étapes",
      steps: [
        "Nous vous contactons 48 h avant l'événement pour finaliser les détails.",
        "Assurez-vous que votre cuisine soit accessible et équipée.",
        "Préparez la liste des allergies et préférences alimentaires de vos invités.",
        "Si ce n'est pas déjà fait, réglez l'acompte de 50 % par PayPal à l'adresse <strong>sarahweya@yahoo.fr</strong> pour confirmer définitivement.",
      ],
      contact: "Une question d'ici là ? Répondez à cet email ou appelez-nous au",
      signature: "À très bientôt pour cette expérience gastronomique,<br/>L'équipe Weya Privé",
    },
    en: {
      subject: "Your booking is confirmed · Weya Privé",
      preheader: "Good news: your Weya Privé experience is confirmed.",
      eyebrow: "Booking confirmed",
      title: `It's confirmed, ${esc(props.name)}`,
      message:
        "Great news! Your booking is confirmed. We look forward to offering you an exceptional culinary experience.",
      details: "Your booking",
      date: "Date",
      location: "Location",
      guests: "Guests",
      formula: "Experience",
      total: "Confirmed total",
      totalNote: "Excluding any travel fees, communicated to you beforehand.",
      quote: "On quotation",
      next: "Next steps",
      steps: [
        "We will contact you 48 hours before the event to finalise the details.",
        "Make sure your kitchen is accessible and equipped.",
        "Prepare the list of your guests' allergies and dietary preferences.",
        "If not already done, pay the 50% deposit via PayPal to <strong>sarahweya@yahoo.fr</strong> to definitively confirm.",
      ],
      contact: "Any question in the meantime? Reply to this email or call us on",
      signature: "Looking forward to this gastronomic experience,<br/>The Weya Privé team",
    },
  }
  const t = copy[language]
  const phone = siteContent[language].contact.phone

  const body = `
    ${eyebrow(t.eyebrow)}
    ${heading(t.title)}
    ${paragraph(t.message)}
    ${sectionTitle(t.details)}
    ${detailsTable([
      [t.formula, esc(props.formula)],
      [t.date, formatDate(props.event_date, language)],
      [t.guests, esc(props.guests)],
      [t.location, esc(props.location)],
    ])}
    ${highlight(t.total, props.total_price > 0 ? formatPrice(props.total_price, language) : t.quote, t.totalNote)}
    ${sectionTitle(t.next)}
    ${numberedSteps(t.steps)}
    ${paragraph(`${t.contact} <a href="tel:${phone.replace(/\s/g, "")}" style="color:${C.espresso};white-space:nowrap;">${phone}</a>.`)}
    ${paragraph(t.signature)}
  `

  return {
    subject: t.subject,
    html: layout({ language, preheader: t.preheader, body }),
  }
}

/* ------------------------------------------------------------------ */
/* Client — reservation cancelled                                     */
/* ------------------------------------------------------------------ */

export const cancellationTemplate = (props: CancellationEmailProps, language: "fr" | "en") => {
  const copy = {
    fr: {
      subject: "Réservation annulée · Weya Privé",
      preheader: "Nous ne pourrons malheureusement pas honorer votre réservation.",
      eyebrow: "Réservation annulée",
      title: `Nous sommes désolés, ${esc(props.name)}`,
      message:
        "Nous ne pourrons malheureusement pas honorer votre réservation. Nous serions ravis de vous proposer une autre date ou une alternative.",
      details: "Réservation concernée",
      date: "Date",
      location: "Lieu",
      guests: "Convives",
      formula: "Expérience",
      reason: "Motif",
      alternatives: "Nous vous proposons de",
      steps: [
        "Choisir une autre date disponible.",
        "Ajuster votre demande selon nos disponibilités.",
        "Nous contacter pour en discuter ensemble.",
      ],
      cta: "Faire une nouvelle demande",
      signature: "Nous espérons vous accueillir très bientôt,<br/>L'équipe Weya Privé",
      footerNote: "Pour reprogrammer, répondez simplement à cet email.",
    },
    en: {
      subject: "Booking cancelled · Weya Privé",
      preheader: "Unfortunately we are unable to honour your booking.",
      eyebrow: "Booking cancelled",
      title: `We are sorry, ${esc(props.name)}`,
      message:
        "Unfortunately we are unable to honour your booking. We would be delighted to offer you another date or an alternative.",
      details: "Booking concerned",
      date: "Date",
      location: "Location",
      guests: "Guests",
      formula: "Experience",
      reason: "Reason",
      alternatives: "We suggest you",
      steps: [
        "Choose another available date.",
        "Adjust your request to our availability.",
        "Contact us to discuss it together.",
      ],
      cta: "Make a new request",
      signature: "We hope to welcome you very soon,<br/>The Weya Privé team",
      footerNote: "To reschedule, simply reply to this email.",
    },
  }
  const t = copy[language]

  const rows: [string, string][] = [
    [t.formula, esc(props.formula)],
    [t.date, formatDate(props.event_date, language)],
    [t.guests, esc(props.guests)],
    [t.location, esc(props.location)],
  ]
  if (props.cancellation_reason) rows.push([t.reason, escMultiline(props.cancellation_reason)])

  const body = `
    ${eyebrow(t.eyebrow)}
    ${heading(t.title)}
    ${paragraph(t.message)}
    ${sectionTitle(t.details)}
    ${detailsTable(rows)}
    ${sectionTitle(t.alternatives)}
    ${numberedSteps(t.steps)}
    <div style="margin-top:36px;text-align:center;">${button(`${siteUrl()}/reservation`, t.cta, "solid")}</div>
    ${paragraph(t.signature)}
  `

  return {
    subject: t.subject,
    html: layout({ language, preheader: t.preheader, body, footerNote: t.footerNote }),
  }
}
