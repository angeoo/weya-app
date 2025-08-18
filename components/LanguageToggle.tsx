"use client"

import { Button } from "@/components/ui/button"
import { Globe } from "lucide-react"

interface LanguageToggleProps {
  currentLanguage: "fr" | "en"
  onToggle: () => void
}

export function LanguageToggle({ currentLanguage, onToggle }: LanguageToggleProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onToggle}
      className="border-amber-600/30 text-amber-700 hover:bg-amber-50 hover:border-amber-600 transition-all duration-300 bg-transparent"
    >
      <Globe className="w-4 h-4 mr-2" />
      {currentLanguage === "fr" ? "EN" : "FR"}
    </Button>
  )
}
