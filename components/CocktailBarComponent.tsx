import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Wine, Clock, Users, Star, Grape } from "lucide-react"

interface CocktailBarComponentProps {
  content: any
}

export function CocktailBarComponent({ content }: CocktailBarComponentProps) {
  return (
    <section
      id="cocktails"
      className="py-20 bg-gradient-to-b from-amber-900 via-amber-800 to-amber-900 text-white relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 border border-amber-400 rounded-full"></div>
        <div className="absolute bottom-32 right-16 w-24 h-24 border border-amber-400 rounded-full"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 border border-amber-400 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 text-amber-300">
            <div className="w-8 h-0.5 bg-amber-400"></div>
            <Wine className="w-5 h-5" />
            <div className="w-8 h-0.5 bg-amber-400"></div>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-white">{content.cocktails.title}</h2>
          <p className="text-xl text-amber-200 max-w-3xl mx-auto mb-8">{content.cocktails.subtitle}</p>
          <div className="inline-flex items-center gap-3 bg-amber-700/30 backdrop-blur-sm rounded-full px-6 py-3 border border-amber-400/30">
            <Users className="w-5 h-5 text-amber-300" />
            <span className="text-amber-200 font-medium">Minimum 20 personnes</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-16">
          {content.cocktails.formulas.map((formula: any, index: number) => (
            <Card
              key={index}
              className={`group hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden relative ${
                formula.popular
                  ? "bg-gradient-to-br from-amber-100 to-white ring-2 ring-amber-400 transform scale-105"
                  : "bg-white/95 backdrop-blur-sm"
              }`}
            >
              {formula.popular && (
                <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white text-center py-2 font-semibold text-sm">
                  <Star className="w-4 h-4 inline mr-1" />
                  Plus Populaire
                </div>
              )}

              <div className="relative h-48 overflow-hidden">
                <img
                  src={formula.image || "/images/cocktails/cocktail-menu.jpg"}
                  alt={formula.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/90 text-amber-900 px-3 py-1 rounded-full text-xs font-semibold">
                  <Clock className="w-3 h-3" />
                  <span>{formula.duration}</span>
                </div>
              </div>

              <CardHeader className="text-center pb-4 pt-6">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 ${
                    formula.popular
                      ? "bg-gradient-to-br from-amber-500 to-amber-600"
                      : "bg-gradient-to-br from-amber-600 to-amber-700"
                  }`}
                >
                  <Wine className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-xl font-serif text-amber-900">{formula.name}</CardTitle>
              </CardHeader>

              <CardContent className="text-center px-6 pb-8">
                <p className={`text-sm mb-6 leading-relaxed ${formula.popular ? "text-amber-800" : "text-gray-600"}`}>
                  {formula.description}
                </p>

                <div className={`text-4xl font-bold mb-2 ${formula.popular ? "text-amber-600" : "text-amber-700"}`}>
                  {formula.price}
                </div>
                <span className="text-sm text-gray-500">par personne</span>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-4 bg-amber-700/20 backdrop-blur-sm rounded-2xl px-8 py-4 border border-amber-400/30">
            <Grape className="w-6 h-6 text-amber-300" />
            <div className="text-left">
              <h4 className="font-semibold text-amber-200 mb-1">Option Verrerie Premium</h4>
              <p className="text-amber-300 text-sm">+5€ par personne • Verres en cristal inclus</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
