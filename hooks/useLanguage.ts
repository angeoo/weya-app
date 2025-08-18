"use client"

import { useState } from "react"
import type { Language } from "@/types"

export const useLanguage = () => {
  const [currentLanguage, setCurrentLanguage] = useState<Language["code"]>("fr")

  const toggleLanguage = () => {
    setCurrentLanguage((prev) => (prev === "fr" ? "en" : "fr"))
  }

  return {
    currentLanguage,
    toggleLanguage,
    setLanguage: setCurrentLanguage,
  }
}
