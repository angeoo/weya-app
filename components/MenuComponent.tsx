import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ChefHat, Sparkles } from "lucide-react"

interface MenuComponentProps {
  content: any
}

export function MenuComponent({ content }: MenuComponentProps) {
  return (
    <section id="menus" className="py-20 bg-gradient-to-b from-white to-amber-50/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 text-amber-700">
            <div className="w-8 h-0.5 bg-amber-600"></div>
            <Sparkles className="w-5 h-5" />
            <div className="w-8 h-0.5 bg-amber-600"></div>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-amber-900">{content.menus.title}</h2>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto">{content.menus.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Menu 50€ */}
          <Card className="group hover:shadow-2xl transition-all duration-700 border-0 bg-white shadow-xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-400 to-amber-600"></div>

            <div className="relative">
              <img
                src="/gourmet-plating.jpg"
                alt="Menu Découverte"
                className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="font-serif text-3xl font-bold mb-2">{content.menus.menu50.title}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-4xl font-bold text-amber-300">{content.menus.menu50.price}</span>
                  <span className="text-amber-200">par personne</span>
                </div>
              </div>
            </div>

            <CardContent className="p-8">
              <p className="text-amber-700 mb-6 italic">{content.menus.menu50.description}</p>
              <div className="space-y-4">
                {content.menus.menu50.items.map((item: any, index: number) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-xl bg-amber-50/50 hover:bg-amber-50 transition-colors"
                  >
                    <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">{index + 1}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-amber-900 mb-1">{item.name}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Menu 80€ */}
          <Card className="group hover:shadow-2xl transition-all duration-700 border-0 bg-white shadow-xl overflow-hidden relative">
            <Badge className="absolute top-6 right-6 z-10 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-4 py-2 text-sm font-semibold">
              <Star className="w-4 h-4 mr-1" />
              Recommandé
            </Badge>

            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-500 to-amber-700"></div>

            <div className="relative">
              <img
                src="/luxury-fine-dining.jpg"
                alt="Menu Prestige"
                className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="font-serif text-3xl font-bold mb-2">{content.menus.menu80.title}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-4xl font-bold text-amber-300">{content.menus.menu80.price}</span>
                  <span className="text-amber-200">par personne</span>
                </div>
              </div>
            </div>

            <CardContent className="p-8">
              <p className="text-amber-700 mb-6 italic">{content.menus.menu80.description}</p>
              <div className="space-y-4">
                {content.menus.menu80.items.map((item: any, index: number) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-xl bg-amber-50/50 hover:bg-amber-50 transition-colors"
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <ChefHat className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-amber-900 mb-1">{item.name}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 p-6 bg-amber-100 rounded-2xl border border-amber-200">
            <ChefHat className="w-8 h-8 text-amber-600" />
            <div className="text-left">
              <h4 className="font-semibold text-amber-900 mb-1">Personnalisation Disponible</h4>
              <p className="text-amber-700 text-sm">
                Tous nos menus peuvent être adaptés selon vos préférences alimentaires et allergies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
