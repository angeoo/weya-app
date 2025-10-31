"use client"

import { useState } from "react"
import { content } from "@/data/content"
import { Navigation } from "@/components/Navigation"
import { Homepage } from "@/components/Homepage"
import { MenuComponent } from "@/components/MenuComponent"
import { CocktailBarComponent } from "@/components/CocktailBarComponent"
import { BookingForm } from "@/components/BookingForm"
import { ContactComponent } from "@/components/ContactComponent"

export default function WeyaPrivePage() {
  const [currentLanguage, setCurrentLanguage] = useState<"fr" | "en">("fr")
  const t = content[currentLanguage]

  const toggleLanguage = () => {
    setCurrentLanguage((prev) => (prev === "fr" ? "en" : "fr"))
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation content={t} currentLanguage={currentLanguage} onLanguageToggle={toggleLanguage} />
    
      <Homepage content={t} />
      <MenuComponent content={t} />
      <CocktailBarComponent content={t} />
      <BookingForm content={t} />
      <ContactComponent content={t} />

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-800 to-amber-900 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full flex items-center justify-center">
                <span className="text-amber-900 font-bold text-xl">W</span>
              </div>
              <h3 className="font-serif text-4xl font-bold text-white">WEYA PRIVÉ</h3>
            </div>
            <p className="text-amber-200 mb-4 text-lg">Chef Privé à Domicile</p>
            <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-amber-500 mx-auto mb-8"></div>
            <p className="text-amber-300">© 2024 Weya Privé. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
