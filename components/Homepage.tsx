"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChefHat, Utensils, Wine, Star } from "lucide-react"

interface HomepageProps {
  content: any
}

export function Homepage({ content }: HomepageProps) {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero-chef.jpg" alt="Chef Weya in kitchen" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-amber-900/80 via-amber-800/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-32 h-32 border border-amber-400/30 rounded-full animate-pulse hidden lg:block"></div>
        <div className="absolute bottom-32 left-16 w-24 h-24 border border-amber-400/20 rounded-full animate-pulse hidden lg:block"></div>

        <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
          <div className="mb-8">
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-amber-600/20 backdrop-blur-sm rounded-full border border-amber-400/30">
              <ChefHat className="w-5 h-5 text-amber-300" />
              <span className="text-amber-200 font-medium">Chef Privé à Domicile</span>
            </div>

            <h1 className="font-serif text-6xl md:text-8xl font-bold mb-6 text-white leading-tight">
              {content.hero.title}
            </h1>

            <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mb-8"></div>

            <p className="text-xl md:text-2xl text-amber-100 mb-4 font-light italic">{content.hero.tagline}</p>

            <p className="text-lg text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">{content.hero.description}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => scrollToSection("menus")}
              className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              <Utensils className="w-5 h-5 mr-2" />
              {content.hero.cta}
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("contact")}
              className="border-2 border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold rounded-full backdrop-blur-sm transition-all duration-300"
            >
              Nous Contacter
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-b from-cream-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-4 text-amber-700">
                <div className="w-8 h-0.5 bg-amber-600"></div>
                <Star className="w-5 h-5" />
                <div className="w-8 h-0.5 bg-amber-600"></div>
              </div>
              <h2 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-amber-900">{content.about.title}</h2>
              <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">{content.about.subtitle}</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
              <div className="space-y-6">
                <p className="text-lg text-gray-700 leading-relaxed">{content.about.story}</p>
                <div className="flex items-center gap-4 p-6 bg-amber-50 rounded-2xl border border-amber-200">
                  <ChefHat className="w-8 h-8 text-amber-600 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-amber-900 mb-1">Notre Philosophie</h4>
                    <p className="text-amber-700 text-sm">
                      Transformer chaque repas en moment d'exception grâce à des saveurs authentiques et un service
                      raffiné.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-amber-400/20 to-amber-600/20 rounded-3xl transform rotate-2"></div>
                <img
                  src="/hero-chef.jpg"
                  alt="Chef preparing gourmet dish"
                  className="relative rounded-2xl shadow-2xl w-full"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {content.about.values.map((value: any, index: number) => (
                <Card
                  key={index}
                  className="group hover:shadow-xl transition-all duration-500 border-0 bg-white shadow-lg overflow-hidden"
                >
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      {index === 0 && <ChefHat className="w-8 h-8 text-white" />}
                      {index === 1 && <Utensils className="w-8 h-8 text-white" />}
                      {index === 2 && <Wine className="w-8 h-8 text-white" />}
                    </div>
                    <h3 className="font-serif text-xl font-bold mb-3 text-amber-900">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
