import { useState } from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ChefHat, Sparkles, ChevronDown } from "lucide-react"

interface MenuComponentProps {
  content: any
}

type MenuKey = "menu50" | "menu120" | "cocktailDinner" | "wedding" | "brunch" | "brunchSimple"

const initialExpansionState: Record<MenuKey, boolean> = {
  menu50: false,
  menu120: false,
  cocktailDinner: false,
  wedding: false,
  brunch: false,
  brunchSimple: false,
}

export function MenuComponent({ content }: MenuComponentProps) {
  const [expandedMenus, setExpandedMenus] = useState(initialExpansionState)
  const isFrench = content?.nav?.home === "Accueil"

  const toggleMenu = (key: MenuKey) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const openLabel = isFrench ? "Voir le détail complet" : "View full menu"
  const closeLabel = isFrench ? "Masquer le détail" : "Hide details"
  const {
    menu50: isMenu50Expanded,
    menu120: isMenu120Expanded,
    cocktailDinner: isCocktailDinnerExpanded,
    wedding: isWeddingExpanded,
    brunch: isBrunchExpanded,
    brunchSimple: isBrunchSimpleExpanded,
  } = expandedMenus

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

            <button
              type="button"
              onClick={() => toggleMenu("menu50")}
              aria-expanded={isMenu50Expanded}
              className="relative block w-full text-left focus:outline-none"
            >
              <img
                src={content.menus.menu50.image || "/gourmet-plating.jpg"}
                alt={content.menus.menu50.title}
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
            </button>

            <CardContent className="p-8">
              <p className="text-amber-700 italic">{content.menus.menu50.description}</p>
              <button
                type="button"
                onClick={() => toggleMenu("menu50")}
                aria-expanded={isMenu50Expanded}
                aria-controls="menu50-items"
                className="mt-6 w-full flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 text-amber-800 font-semibold transition-colors hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-white"
              >
                <span>{isMenu50Expanded ? closeLabel : openLabel}</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${isMenu50Expanded ? "rotate-180" : ""}`}
                />
              </button>
              <div
                id="menu50-items"
                className={`space-y-4 ${isMenu50Expanded ? "mt-6" : "hidden"}`}
              >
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

          {/* Menu 145€ (Premium) */}
          <Card className="group hover:shadow-2xl transition-all duration-700 border-0 bg-white shadow-xl overflow-hidden relative">
            <Badge className="absolute top-6 right-6 z-10 bg-gradient-to-r from-amber-600 to-amber-800 text-white px-4 py-2 text-sm font-semibold">
              <Sparkles className="w-4 h-4 mr-1" />
              Signature
            </Badge>

            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-600 to-amber-800"></div>

            <button
              type="button"
              onClick={() => toggleMenu("menu120")}
              aria-expanded={isMenu120Expanded}
              className="relative block w-full text-left focus:outline-none"
            >
              <img
                src={content.menus.menu120.image || "/luxury-gourmet-meal.png"}
                alt={content.menus.menu120.title}
                className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="font-serif text-3xl font-bold mb-2">{content.menus.menu120.title}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-4xl font-bold text-amber-300">{content.menus.menu120.price}</span>
                  <span className="text-amber-200">par personne</span>
                </div>
              </div>
            </button>

            <CardContent className="p-8">
              <p className="text-amber-700 italic">{content.menus.menu120.description}</p>
              {content.menus.menu120.note && (
                <p className="text-amber-600 text-sm mt-2">{content.menus.menu120.note}</p>
              )}
              <button
                type="button"
                onClick={() => toggleMenu("menu120")}
                aria-expanded={isMenu120Expanded}
                aria-controls="menu120-items"
                className="mt-6 w-full flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 text-amber-800 font-semibold transition-colors hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-white"
              >
                <span>{isMenu120Expanded ? closeLabel : openLabel}</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${isMenu120Expanded ? "rotate-180" : ""}`}
                />
              </button>
              <div
                id="menu120-items"
                className={`space-y-4 ${isMenu120Expanded ? "mt-6" : "hidden"}`}
              >
                {content.menus.menu120.items.map((item: any, index: number) => (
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

          {/* Cocktail Dînatoire 100€ */}
          <Card className="group hover:shadow-2xl transition-all duration-700 border-0 bg-white shadow-xl overflow-hidden relative">
            <Badge className="absolute top-6 right-6 z-10 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-4 py-2 text-sm font-semibold">
              <Star className="w-4 h-4 mr-1" />
              Recommandé
            </Badge>

            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-500 to-amber-700"></div>

            <button
              type="button"
              onClick={() => toggleMenu("cocktailDinner")}
              aria-expanded={isCocktailDinnerExpanded}
              className="relative block w-full text-left focus:outline-none"
            >
              <img
                src={content.menus.cocktailDinner.image || "/luxury-fine-dining.jpg"}
                alt={content.menus.cocktailDinner.title}
                className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="font-serif text-3xl font-bold mb-2">{content.menus.cocktailDinner.title}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-4xl font-bold text-amber-300">{content.menus.cocktailDinner.price}</span>
                  <span className="text-amber-200">par personne</span>
                </div>
              </div>
            </button>

            <CardContent className="p-8">
              <p className="text-amber-700 italic">{content.menus.cocktailDinner.description}</p>
              {content.menus.cocktailDinner.note && (
                <p className="text-amber-600 text-sm mt-2">{content.menus.cocktailDinner.note}</p>
              )}
              <button
                type="button"
                onClick={() => toggleMenu("cocktailDinner")}
                aria-expanded={isCocktailDinnerExpanded}
                aria-controls="cocktail-dinner-items"
                className="mt-6 w-full flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 text-amber-800 font-semibold transition-colors hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-white"
              >
                <span>{isCocktailDinnerExpanded ? closeLabel : openLabel}</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${isCocktailDinnerExpanded ? "rotate-180" : ""}`}
                />
              </button>
              <div
                id="cocktail-dinner-items"
                className={`space-y-4 ${isCocktailDinnerExpanded ? "mt-6" : "hidden"}`}
              >
                {content.menus.cocktailDinner.items.map((item: any, index: number) => (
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

          {/* Menu de Mariage 250€ */}
          <Card className="group hover:shadow-2xl transition-all duration-700 border-0 bg-white shadow-xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-500 to-amber-700"></div>
            <button
              type="button"
              onClick={() => toggleMenu("wedding")}
              aria-expanded={isWeddingExpanded}
              className="relative block w-full text-left focus:outline-none"
            >
              <img
                src={content.menus.wedding.image || "/gourmet-dish.png"}
                alt={content.menus.wedding.title}
                className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="font-serif text-3xl font-bold mb-2">{content.menus.wedding.title}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-4xl font-bold text-amber-300">{content.menus.wedding.price}</span>
                  <span className="text-amber-200">par personne</span>
                </div>
              </div>
            </button>

            <CardContent className="p-8">
              <p className="text-amber-700 italic">{content.menus.wedding.description}</p>
              {content.menus.wedding.note && (
                <p className="text-amber-600 text-sm mt-2">{content.menus.wedding.note}</p>
              )}
              <button
                type="button"
                onClick={() => toggleMenu("wedding")}
                aria-expanded={isWeddingExpanded}
                aria-controls="wedding-menu-items"
                className="mt-6 w-full flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 text-amber-800 font-semibold transition-colors hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-white"
              >
                <span>{isWeddingExpanded ? closeLabel : openLabel}</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${isWeddingExpanded ? "rotate-180" : ""}`}
                />
              </button>
              <div
                id="wedding-menu-items"
                className={`space-y-4 ${isWeddingExpanded ? "mt-6" : "hidden"}`}
              >
                {content.menus.wedding.items.map((item: any, index: number) => (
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
        </div>

        {/* Brunch Section */}
        <div className="mt-20 grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Brunch Cocktail */}
          <Card className="group hover:shadow-2xl transition-all duration-700 border-0 bg-white shadow-xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-400 to-amber-600"></div>
            <button
              type="button"
              onClick={() => toggleMenu("brunch")}
              aria-expanded={isBrunchExpanded}
              className="relative block w-full text-left focus:outline-none"
            >
              <img
                src={content.menus.brunch.image || "/chef-cooking-elegant.jpg"}
                alt={content.menus.brunch.title}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="font-serif text-3xl font-bold mb-2">{content.menus.brunch.title}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-amber-300">{content.menus.brunch.price}</span>
                  <span className="text-amber-200">par personne</span>
                </div>
              </div>
            </button>
            <CardContent className="p-8">
              <p className="text-amber-700 italic">{content.menus.brunch.description}</p>
              {content.menus.brunch.note && (
                <p className="text-amber-600 text-sm mt-2">{content.menus.brunch.note}</p>
              )}
              <button
                type="button"
                onClick={() => toggleMenu("brunch")}
                aria-expanded={isBrunchExpanded}
                aria-controls="brunch-menu-items"
                className="mt-6 w-full flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 text-amber-800 font-semibold transition-colors hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-white"
              >
                <span>{isBrunchExpanded ? closeLabel : openLabel}</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${isBrunchExpanded ? "rotate-180" : ""}`}
                />
              </button>
              <div
                id="brunch-menu-items"
                className={`space-y-3 ${isBrunchExpanded ? "mt-6" : "hidden"}`}
              >
                {content.menus.brunch.items.map((item: any, index: number) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-600 mt-2" />
                    <div>
                      <h4 className="font-semibold text-amber-900">{item.name}</h4>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Brunch Traditionnel */}
          <Card className="group hover:shadow-2xl transition-all duration-700 border-0 bg-white shadow-xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-400 to-amber-600"></div>
            <button
              type="button"
              onClick={() => toggleMenu("brunchSimple")}
              aria-expanded={isBrunchSimpleExpanded}
              className="relative block w-full text-left focus:outline-none"
            >
              <img
                src={content.menus.brunchSimple.image || "/elegant-chef-gourmet.png"}
                alt={content.menus.brunchSimple.title}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="font-serif text-3xl font-bold mb-2">{content.menus.brunchSimple.title}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-amber-300">{content.menus.brunchSimple.price}</span>
                  <span className="text-amber-200">par personne</span>
                </div>
              </div>
            </button>
            <CardContent className="p-8">
              <p className="text-amber-700 italic">{content.menus.brunchSimple.description}</p>
              {content.menus.brunchSimple.note && (
                <p className="text-amber-600 text-sm mt-2">{content.menus.brunchSimple.note}</p>
              )}
              <button
                type="button"
                onClick={() => toggleMenu("brunchSimple")}
                aria-expanded={isBrunchSimpleExpanded}
                aria-controls="brunch-simple-items"
                className="mt-6 w-full flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 text-amber-800 font-semibold transition-colors hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-white"
              >
                <span>{isBrunchSimpleExpanded ? closeLabel : openLabel}</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${isBrunchSimpleExpanded ? "rotate-180" : ""}`}
                />
              </button>
              <div
                id="brunch-simple-items"
                className={`space-y-3 ${isBrunchSimpleExpanded ? "mt-6" : "hidden"}`}
              >
                {content.menus.brunchSimple.items.map((item: any, index: number) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-600 mt-2" />
                    <div>
                      <h4 className="font-semibold text-amber-900">{item.name}</h4>
                      <p className="text-gray-600 text-sm">{item.description}</p>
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
