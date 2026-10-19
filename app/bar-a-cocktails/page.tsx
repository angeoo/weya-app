import type { Metadata } from "next"
import { BarView } from "@/components/site/views/BarView"

export const metadata: Metadata = {
  title: "Bar à cocktails",
  description: "Bar à cocktails à domicile : formules Découverte, Plaisir, Premium et Sans Alcool, dès 20 personnes.",
}

export default function BarPage() {
  return <BarView />
}
