import type { Metadata } from "next"
import { ContactView } from "@/components/site/views/ContactView"

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez Weya Privé, chef privé à domicile en Île-de-France.",
}

export default function ContactPage() {
  return <ContactView />
}
