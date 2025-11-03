interface EmailTemplateProps {
  name: string
  email: string
  event_date: string
  location: string
  guests: number
  formula: string
  message?: string
  reservation_id: string
  confirmation_token: string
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

export const pendingReservationTemplate = (props: EmailTemplateProps, language: "fr" | "en") => {
  const content = {
    fr: {
      subject: "Demande de réservation reçue - Weya Privée",
      title: "Demande de réservation reçue",
      greeting: `Bonjour ${props.name},`,
      message:
        "Nous avons bien reçu votre demande de réservation. Notre équipe va examiner votre demande et vous contactera sous 24h pour confirmation.",
      payment_notice:
        "Pour confirmer votre réservation, merci de régler 50% du montant via PayPal à l'adresse <strong>sarahweya@yahoo.fr</strong>.",
      details: "Détails de votre réservation :",
      date: "Date",
      location: "Lieu",
      guests: "Invités",
      formula: "Formule",
      total: "Total estimé",
      status: "Statut : En attente de confirmation",
      next_steps: "Prochaines étapes :",
      step1: "• Notre chef examinera votre demande",
      step2: "• Vous recevrez un email de confirmation ou de modification sous 24h",
      step3: "• En cas de confirmation, nous vous contacterons pour finaliser les détails",
      footer: "Merci pour votre confiance,<br/>L'équipe Weya Privé",
    },
    en: {
      subject: "Reservation request received - Weya Privée",
      title: "Reservation request received",
      greeting: `Hello ${props.name},`,
      message:
        "We have received your reservation request. Our team will review your request and contact you within 24h for confirmation.",
      payment_notice:
        "To confirm your booking, please pay 50% of the total via PayPal to <strong>sarahweya@yahoo.fr</strong>.",
      details: "Your reservation details:",
      date: "Date",
      location: "Location",
      guests: "Guests",
      formula: "Formula",
      total: "Estimated total",
      status: "Status: Pending confirmation",
      next_steps: "Next steps:",
      step1: "• Our chef will review your request",
      step2: "• You will receive a confirmation or modification email within 24h",
      step3: "• Upon confirmation, we will contact you to finalize details",
      footer: "Thank you for your trust,<br/>The Weya Privé team",
    },
  }

  const t = content[language]

  return {
    subject: t.subject,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #d97706, #b45309); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #d97706; }
            .detail-row { margin: 10px 0; }
            .label { font-weight: bold; color: #d97706; }
            .status { background: #fef3c7; padding: 10px; border-radius: 5px; text-align: center; font-weight: bold; color: #92400e; }
            .next-steps { background: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .total-price { background: #f0fdf4; padding: 15px; border-radius: 8px; text-align: center; margin: 15px 0; border: 2px solid #22c55e; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>${t.title}</h1>
            </div>
            <div class="content">
              <p>${t.greeting}</p>
              <p>${t.message}</p>
              <p>${t.payment_notice}</p>
              
              <h3>${t.details}</h3>
              <div class="details">
                <div class="detail-row"><span class="label">${t.date}:</span> ${new Date(props.event_date).toLocaleDateString(language === "fr" ? "fr-FR" : "en-US")}</div>
                <div class="detail-row"><span class="label">${t.location}:</span> ${props.location}</div>
                <div class="detail-row"><span class="label">${t.guests}:</span> ${props.guests}</div>
                <div class="detail-row"><span class="label">${t.formula}:</span> ${props.formula}</div>
                ${props.message ? `<div class="detail-row"><span class="label">Message:</span> ${props.message}</div>` : ""}
              </div>
              
              <div class="total-price">
                <h3 style="margin: 0; color: #16a34a;">${t.total}: ${props.total_price}€</h3>
              </div>
              
              <div class="status">${t.status}</div>
              
              <div class="next-steps">
                <h4>${t.next_steps}</h4>
                <p>${t.step1}</p>
                <p>${t.step2}</p>
                <p>${t.step3}</p>
              </div>
              
              <p style="margin-top: 30px;">${t.footer}</p>
            </div>
          </div>
        </body>
      </html>
    `,
  }
}

export const adminNotificationTemplate = (props: AdminEmailProps) => {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    process.env.APP_BASE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "");
  const confirmUrl = `${baseUrl}/api/reservations/confirm?token=${props.confirmation_token}`
  const cancelUrl = `${baseUrl}/api/reservations/cancel?token=${props.confirmation_token}`

  return {
    subject: `🔔 Nouvelle réservation à traiter - ${props.name} (${props.total_price}€)`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 700px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #dc2626, #b91c1c); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #dc2626; }
            .user-stats { background: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #3b82f6; }
            .detail-row { margin: 10px 0; }
            .label { font-weight: bold; color: #dc2626; }
            .user-label { font-weight: bold; color: #3b82f6; }
            .actions { text-align: center; margin: 30px 0; }
            .btn { display: inline-block; padding: 15px 30px; margin: 0 10px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; }
            .btn-confirm { background: #10b981; color: white; }
            .btn-cancel { background: #ef4444; color: white; }
            .btn:hover { opacity: 0.9; }
            .total-highlight { background: #f0fdf4; padding: 15px; border-radius: 8px; text-align: center; margin: 15px 0; border: 2px solid #22c55e; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🔔 Nouvelle Réservation à Traiter</h1>
            </div>
            <div class="content">
              <p><strong>Une nouvelle demande de réservation nécessite votre attention.</strong></p>
              
              <div class="details">
                <h3>📋 Détails de la Réservation</h3>
                <div class="detail-row"><span class="label">Client:</span> ${props.name}</div>
                <div class="detail-row"><span class="label">Email:</span> ${props.email}</div>
                <div class="detail-row"><span class="label">Date:</span> ${new Date(props.event_date).toLocaleDateString("fr-FR")}</div>
                <div class="detail-row"><span class="label">Lieu:</span> ${props.location}</div>
                <div class="detail-row"><span class="label">Invités:</span> ${props.guests}</div>
                <div class="detail-row"><span class="label">Formule:</span> ${props.formula}</div>
                ${props.message ? `<div class="detail-row"><span class="label">Message:</span> ${props.message}</div>` : ""}
                <div class="detail-row"><span class="label">ID:</span> ${props.reservation_id}</div>
              </div>
              
              <div class="total-highlight">
                <h3 style="margin: 0; color: #16a34a;">💰 Total: ${props.total_price}€</h3>
              </div>
              
              ${
                props.user_stats
                  ? `
              <div class="user-stats">
                <h3>👤 Historique Client</h3>
                <div class="detail-row"><span class="user-label">Réservations totales:</span> ${props.user_stats.total_reservations}</div>
                <div class="detail-row"><span class="user-label">Montant total dépensé:</span> ${props.user_stats.total_spent}€</div>
                <div class="detail-row"><span class="user-label">Réservations récentes:</span> ${props.user_stats.recent_reservations}</div>
                ${props.user_stats.total_reservations > 0 ? '<div style="color: #16a34a; font-weight: bold;">✅ Client fidèle</div>' : '<div style="color: #f59e0b; font-weight: bold;">🆕 Nouveau client</div>'}
              </div>
              `
                  : ""
              }
              
              <div class="actions">
                <a href="${confirmUrl}" class="btn btn-confirm">✅ Confirmer la Réservation</a>
                <a href="${cancelUrl}" class="btn btn-cancel">❌ Annuler la Réservation</a>
              </div>
              
              <p style="font-size: 14px; color: #666; text-align: center;">
                Cliquez sur l'un des boutons ci-dessus pour traiter cette réservation.<br/>
                Le client recevra automatiquement un email de confirmation ou d'annulation.
              </p>
            </div>
          </div>
        </body>
      </html>
    `,
  }
}

export const confirmationTemplate = (props: EmailTemplateProps, language: "fr" | "en") => {
  const content = {
    fr: {
      subject: "✅ Réservation confirmée - Weya Privé",
      title: "Réservation Confirmée ✅",
      greeting: `Bonjour ${props.name},`,
      message:
        "Excellente nouvelle ! Votre réservation a été confirmée. Nous avons hâte de vous offrir une expérience culinaire exceptionnelle.",
      details: "Détails de votre réservation confirmée :",
      total: "Total confirmé",
      nextSteps: "Prochaines étapes :",
      step1: "• Nous vous contacterons 48h avant l'événement pour finaliser les détails",
      step2: "• Assurez-vous que votre cuisine soit accessible et équipée",
      step3: "• Préparez la liste des allergies et préférences alimentaires",
      step4: "• Un acompte de 30% pourra être demandé pour confirmer définitivement",
      contact: "Pour toute question, contactez-nous :",
      footer: "À bientôt pour cette expérience gastronomique !<br/>L'équipe Weya Privé",
    },
    en: {
      subject: "✅ Reservation confirmed - Weya Privé",
      title: "Reservation Confirmed ✅",
      greeting: `Hello ${props.name},`,
      message:
        "Great news! Your reservation has been confirmed. We look forward to offering you an exceptional culinary experience.",
      details: "Your confirmed reservation details:",
      total: "Confirmed total",
      nextSteps: "Next steps:",
      step1: "• We will contact you 48h before the event to finalize details",
      step2: "• Make sure your kitchen is accessible and equipped",
      step3: "• Prepare the list of allergies and dietary preferences",
      step4: "• A 30% deposit may be requested to definitively confirm",
      contact: "For any questions, contact us:",
      footer: "Looking forward to this gastronomic experience!<br/>The Weya Privé team",
    },
  }

  const t = content[language]

  return {
    subject: t.subject,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #10b981; }
            .detail-row { margin: 10px 0; }
            .label { font-weight: bold; color: #10b981; }
            .status { background: #d1fae5; padding: 10px; border-radius: 5px; text-align: center; font-weight: bold; color: #065f46; }
            .next-steps { background: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .contact-info { background: #fef3c7; padding: 15px; border-radius: 5px; margin: 20px 0; }
            .total-confirmed { background: #f0fdf4; padding: 15px; border-radius: 8px; text-align: center; margin: 15px 0; border: 2px solid #22c55e; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>${t.title}</h1>
            </div>
            <div class="content">
              <p>${t.greeting}</p>
              <p>${t.message}</p>
              
              <h3>${t.details}</h3>
              <div class="details">
                <div class="detail-row"><span class="label">Date:</span> ${new Date(props.event_date).toLocaleDateString(language === "fr" ? "fr-FR" : "en-US")}</div>
                <div class="detail-row"><span class="label">${language === "fr" ? "Lieu" : "Location"}:</span> ${props.location}</div>
                <div class="detail-row"><span class="label">${language === "fr" ? "Invités" : "Guests"}:</span> ${props.guests}</div>
                <div class="detail-row"><span class="label">${language === "fr" ? "Formule" : "Formula"}:</span> ${props.formula}</div>
              </div>
              
              <div class="total-confirmed">
                <h3 style="margin: 0; color: #16a34a;">${t.total}: ${props.total_price}€</h3>
              </div>
              
              <div class="status">Statut : Confirmée ✅</div>
              
              <div class="next-steps">
                <h4>${t.nextSteps}</h4>
                <p>${t.step1}</p>
                <p>${t.step2}</p>
                <p>${t.step3}</p>
                <p>${t.step4}</p>
              </div>
              
              <div class="contact-info">
                <h4>${t.contact}</h4>
                <p>📧 sarahweya@yahoo.fr</p>
                <p>📱 06 52 40 49 69</p>
              </div>
              
              <p style="margin-top: 30px;">${t.footer}</p>
            </div>
          </div>
        </body>
      </html>
    `,
  }
}

export const cancellationTemplate = (props: CancellationEmailProps, language: "fr" | "en") => {
  const content = {
    fr: {
      subject: "❌ Réservation annulée - Weya Privé",
      title: "Réservation Annulée",
      greeting: `Bonjour ${props.name},`,
      message: "Nous sommes désolés de vous informer que votre réservation a été annulée.",
      details: "Détails de la réservation annulée :",
      reason: "Raison de l'annulation",
      alternative: "Nous vous invitons à :",
      alt1: "• Choisir une autre date disponible",
      alt2: "• Modifier votre demande selon nos disponibilités",
      alt3: "• Nous contacter pour discuter d'alternatives",
      contact: "Pour reprogrammer ou discuter, contactez-nous :",
      footer: "Nous espérons pouvoir vous accueillir prochainement,<br/>L'équipe Weya Privé",
    },
    en: {
      subject: "❌ Reservation cancelled - Weya Privé",
      title: "Reservation Cancelled",
      greeting: `Hello ${props.name},`,
      message: "We are sorry to inform you that your reservation has been cancelled.",
      details: "Cancelled reservation details:",
      reason: "Cancellation reason",
      alternative: "We invite you to:",
      alt1: "• Choose another available date",
      alt2: "• Modify your request according to our availability",
      alt3: "• Contact us to discuss alternatives",
      contact: "To reschedule or discuss, contact us:",
      footer: "We hope to welcome you soon,<br/>The Weya Privé team",
    },
  }

  const t = content[language]

  return {
    subject: t.subject,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #ef4444, #dc2626); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ef4444; }
            .detail-row { margin: 10px 0; }
            .label { font-weight: bold; color: #ef4444; }
            .reason { background: #fef2f2; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f87171; }
            .alternatives { background: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .contact-info { background: #fef3c7; padding: 15px; border-radius: 5px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>${t.title}</h1>
            </div>
            <div class="content">
              <p>${t.greeting}</p>
              <p>${t.message}</p>
              
              <h3>${t.details}</h3>
              <div class="details">
                <div class="detail-row"><span class="label">Date:</span> ${new Date(props.event_date).toLocaleDateString(language === "fr" ? "fr-FR" : "en-US")}</div>
                <div class="detail-row"><span class="label">${language === "fr" ? "Lieu" : "Location"}:</span> ${props.location}</div>
                <div class="detail-row"><span class="label">${language === "fr" ? "Invités" : "Guests"}:</span> ${props.guests}</div>
                <div class="detail-row"><span class="label">${language === "fr" ? "Formule" : "Formula"}:</span> ${props.formula}</div>
              </div>
              
              ${
                props.cancellation_reason
                  ? `
              <div class="reason">
                <h4>${t.reason}:</h4>
                <p>${props.cancellation_reason}</p>
              </div>
              `
                  : ""
              }
              
              <div class="alternatives">
                <h4>${t.alternative}</h4>
                <p>${t.alt1}</p>
                <p>${t.alt2}</p>
                <p>${t.alt3}</p>
              </div>
              
              <div class="contact-info">
                <h4>${t.contact}</h4>
                <p>📧 sarahweya@yahoo.fr</p>
                <p>📱 06 52 40 49 69</p>
              </div>
              
              <p style="margin-top: 30px;">${t.footer}</p>
            </div>
          </div>
        </body>
      </html>
    `,
  }
}
