import type { Metadata } from "next"
import { Cormorant_Garamond, Jost } from "next/font/google"
import { LanguageProvider } from "@/components/LanguageProvider"
import { Navigation } from "@/components/site/Navigation"
import { Footer } from "@/components/site/Footer"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
})

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://weya-privee.fr"),
  title: {
    default: "Weya Privé · Chef privé à domicile en Île-de-France",
    template: "%s · Weya Privé",
  },
  description:
    "Expériences gastronomiques sur mesure à domicile : menu dégustation, expérience signature, brunch, cocktail dînatoire, mariage et bar à cocktails.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <LanguageProvider>
          <Navigation />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
        <Toaster
          theme="light"
          position="top-center"
          offset={96}
          toastOptions={{
            classNames: {
              toast: "!rounded-none !border-sand !bg-ivory !text-espresso !font-sans !shadow-lg",
              error: "!border-l-4 !border-l-destructive",
              success: "!border-l-4 !border-l-bronze",
            },
          }}
        />
      </body>
    </html>
  )
}
