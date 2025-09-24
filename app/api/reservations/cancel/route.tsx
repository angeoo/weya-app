import { type NextRequest, NextResponse } from "next/server"
import { cancelReservation } from "@/app/actions/reservations"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const token = searchParams.get("token")
    const reason = searchParams.get("reason") || "Indisponibilité du chef"
    const notes = searchParams.get("notes") || ""

    if (!token) {
      return NextResponse.json({ error: "Token manquant" }, { status: 400 })
    }

    // Cancel using the confirmation token
    const result = (await cancelReservation({
      confirmation_token: token,
      action: "cancel",
      cancellation_reason: reason,
      admin_notes: notes,
    })) as { success: boolean; message?: string; reservation?: any }

    if (!result.success) {
      return new NextResponse(
        `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <title>Erreur</title>
            <style>
              body { font-family: Arial, sans-serif; text-align: center; padding: 50px; background: #f9f9f9; }
              .container { max-width: 500px; margin: 0 auto; background: white; padding: 40px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
              .error { color: #ef4444; font-size: 24px; margin-bottom: 20px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="error">❌ Erreur</div>
              <p>${result.message}</p>
            </div>
          </body>
        </html>
      `,
        {
          headers: {
            "Content-Type": "text/html",
          },
        },
      )
    }

    const reservation = result.reservation
    // Return cancellation page
    return new NextResponse(
      `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Réservation Annulée</title>
          <style>
            body { font-family: Arial, sans-serif; text-align: center; padding: 50px; background: #f9f9f9; }
            .container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
            .cancelled { color: #ef4444; font-size: 24px; margin-bottom: 20px; }
            .details { background: #fef2f2; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: left; }
            .btn { display: inline-block; padding: 15px 30px; background: #d97706; color: white; text-decoration: none; border-radius: 8px; margin: 10px; }
            .reason { background: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="cancelled">❌ Réservation Annulée</div>
            <h2>${reservation?.name ?? "Réservation"}</h2>
            
            <div class="details">
              <p><strong>Date:</strong> ${reservation?.event_date ? new Date(reservation.event_date).toLocaleDateString("fr-FR") : "-"}</p>
              <p><strong>Lieu:</strong> ${reservation?.location ?? "-"}</p>
              <p><strong>Invités:</strong> ${reservation?.guests ?? "-"}</p>
              <p><strong>Formule:</strong> ${reservation?.formula ?? "-"}</p>
              <p><strong>Total:</strong> ${reservation?.total_price ?? "-"}€</p>
            </div>
            
            ${
              reason
                ? `
            <div class="reason">
              <h4>Raison de l'annulation:</h4>
              <p>${reason}</p>
            </div>
            `
                : ""
            }
            
            <p>✉️ Un email d'annulation a été envoyé au client.</p>
            
            <a href="mailto:${reservation?.email ?? ""}" class="btn">📧 Contacter le Client</a>
            <a href="tel:0652404969" class="btn">📱 Appeler Sarah</a>
          </div>
        </body>
      </html>
    `,
      {
        headers: {
          "Content-Type": "text/html",
        },
      },
    )
  } catch (error) {
    console.error("Error cancelling reservation:", error)
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
