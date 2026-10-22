import type { Metadata } from "next"
import { ReservationView } from "@/components/site/views/ReservationView"

export const metadata: Metadata = {
  title: "Réservation",
  description: "Réservez votre expérience gastronomique à domicile. Réponse sous 24 h.",
}

// Static page served from the CDN: the ?formule= preset is read client-side (see ReservationView)
export default function ReservationPage() {
  return <ReservationView />
}
