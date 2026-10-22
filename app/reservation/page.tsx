import type { Metadata } from "next"
import { ReservationView } from "@/components/site/views/ReservationView"

export const metadata: Metadata = {
  title: "Réservation",
  description: "Réservez votre expérience gastronomique à domicile. Réponse sous 24 h.",
}

// Must stay dynamic: once prerendered as static (Next 15.2), Server Action POSTs to this route break
// (HTML of the prerendered page on Vercel, "e[o] is not a function" locally), so no booking is
// saved and no email is sent. The ?formule= preset is read client-side (see ReservationView).
export const dynamic = "force-dynamic"

export default function ReservationPage() {
  return <ReservationView />
}
