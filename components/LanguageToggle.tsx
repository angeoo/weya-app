"use client"

import { useLanguage } from "@/components/LanguageProvider"

export function LanguageToggle({ light = false }: { light?: boolean }) {
  const { lang, toggle } = useLanguage()
  const active = light ? "text-ivory" : "text-espresso"
  const inactive = light ? "text-ivory/60" : "text-stone"

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
      className="text-xs tracking-[0.2em] uppercase transition-colors"
    >
      <span className={lang === "fr" ? active : inactive}>FR</span>
      <span className={`mx-1.5 ${inactive}`}>/</span>
      <span className={lang === "en" ? active : inactive}>EN</span>
    </button>
  )
}
