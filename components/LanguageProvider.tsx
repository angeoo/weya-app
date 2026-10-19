"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { content, type Lang, type SiteContent } from "@/data/content"

const STORAGE_KEY = "weya-lang"

interface LanguageContextValue {
  lang: Lang
  t: SiteContent
  toggle: () => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("fr")

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (stored === "fr" || stored === "en") setLang(stored)
    } catch {
      // storage unavailable (private mode, blocked cookies): keep default
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const toggle = () => {
    setLang((prev) => {
      const next = prev === "fr" ? "en" : "fr"
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // ignore
      }
      return next
    })
  }

  return <LanguageContext.Provider value={{ lang, t: content[lang], toggle }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider")
  return ctx
}
