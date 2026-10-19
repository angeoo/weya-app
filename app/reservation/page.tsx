import type { Metadata } from "next"
import { ReservationView } from "@/components/site/views/ReservationView"

export const metadata: Metadata = {
  title: "Réservation",
  description: "Réservez votre expérience gastronomique à domicile. Réponse sous 24 h.",
}

export default async function ReservationPage({
  searchParams,
}: {
  searchParams: Promise<{ formule?: string | string[] }>
}) {
  const { formule } = await searchParams
  return <ReservationView preset={typeof formule === "string" ? formule : undefined} />
}
