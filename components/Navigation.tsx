"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { LanguageToggle } from "./LanguageToggle"

interface NavigationProps {
  content: any
  currentLanguage: "fr" | "en"
  onLanguageToggle: () => void
}

export function Navigation({ content, currentLanguage, onLanguageToggle }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
    setIsMobileMenuOpen(false)
  }

  const navItems = [
    { key: "home", id: "hero" },
    { key: "about", id: "about" },
    { key: "menus", id: "menus" },
    { key: "cocktails", id: "cocktails" },
    { key: "booking", id: "booking" },
    { key: "contact", id: "contact" },
  ]

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-cream-50/95 backdrop-blur-md shadow-lg border-b border-amber-200" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-amber-700 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">W</span>
            </div>
            <div className="font-serif text-2xl font-bold text-amber-800 tracking-wide">WEYA PRIVÉ</div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-3 py-2 font-medium transition-all duration-300 ${
                  isScrolled ? "text-amber-800 hover:text-amber-600" : "text-white hover:text-amber-200"
                }`}
              >
                {content.nav[item.key]}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-600 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
            <LanguageToggle currentLanguage={currentLanguage} onToggle={onLanguageToggle} />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <LanguageToggle currentLanguage={currentLanguage} onToggle={onLanguageToggle} />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`${isScrolled ? "text-amber-800" : "text-white"} hover:bg-amber-100/20`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-amber-200/30">
            <div className="flex flex-col space-y-4 pt-4">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left font-medium transition-colors ${
                    isScrolled ? "text-amber-800 hover:text-amber-600" : "text-white hover:text-amber-200"
                  }`}
                >
                  {content.nav[item.key]}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
