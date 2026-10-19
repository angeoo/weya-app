import type { Metadata } from "next"
import { ExperiencesView } from "@/components/site/views/ExperiencesView"

export const metadata: Metadata = {
  title: "Nos expériences",
  description:
    "Menu dégustation, expérience signature, cocktail dînatoire, menu mariage, brunchs et création de menu sur mesure à domicile.",
}

export default function ExperiencesPage() {
  return <ExperiencesView />
}
