import type { Metadata } from "next"
import { ChefView } from "@/components/site/views/ChefView"

export const metadata: Metadata = {
  title: "Le Chef",
  description: "L'histoire et les valeurs de la cheffe de Weya Privé.",
}

export default function ChefPage() {
  return <ChefView />
}
