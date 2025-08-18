import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, Instagram, MapPin, Clock } from "lucide-react"

interface ContactComponentProps {
  content: any
}

export function ContactComponent({ content }: ContactComponentProps) {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: content.contact.email,
      href: `mailto:${content.contact.email}`,
      description: "Réponse sous 24h",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Phone,
      title: "Téléphone",
      value: content.contact.phone,
      href: `tel:${content.contact.phone}`,
      description: "Lun-Dim 9h-20h",
      color: "from-green-500 to-green-600",
    },
    {
      icon: Instagram,
      title: "Instagram",
      value: content.contact.instagram,
      href: "https://instagram.com/weyaaa",
      description: "Suivez nos créations",
      color: "from-pink-500 to-purple-600",
    },
  ]

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-cream-50 to-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 text-amber-700">
              <div className="w-8 h-0.5 bg-amber-600"></div>
              <Clock className="w-5 h-5" />
              <div className="w-8 h-0.5 bg-amber-600"></div>
            </div>
            <h2 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-amber-900">{content.contact.title}</h2>
            <p className="text-xl text-amber-700 mb-8">{content.contact.subtitle}</p>

            <div className="inline-flex items-center gap-3 bg-amber-100 rounded-2xl px-8 py-4 border border-amber-200">
              <MapPin className="w-6 h-6 text-amber-600" />
              <div className="text-left">
                <h4 className="font-semibold text-amber-900 mb-1">Zone de Service</h4>
                <p className="text-amber-700 font-medium">{content.contact.coverage}</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {contactMethods.map((method, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 border-0 bg-white shadow-lg overflow-hidden"
              >
                <CardContent className="p-8 text-center">
                  <div
                    className={`w-20 h-20 bg-gradient-to-br ${method.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <method.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-2 text-amber-900">{method.title}</h3>
                  <p className="text-amber-700 mb-2 break-all font-medium">{method.value}</p>
                  <p className="text-gray-600 text-sm mb-6">{method.description}</p>
                  <Button
                    asChild
                    className={`bg-gradient-to-r ${method.color} hover:shadow-lg transform hover:scale-105 transition-all duration-300 rounded-xl px-6 py-3`}
                  >
                    <a
                      href={method.href}
                      target={method.title === "Instagram" ? "_blank" : undefined}
                      rel={method.title === "Instagram" ? "noopener noreferrer" : undefined}
                    >
                      Contacter
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Card className="bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-2xl border-0 overflow-hidden">
              <CardContent className="p-12">
                <h3 className="font-serif text-3xl font-bold mb-4">Prêt pour une Expérience Gastronomique Unique ?</h3>
                <p className="text-amber-100 mb-8 text-lg max-w-2xl mx-auto">
                  Contactez-nous dès maintenant pour discuter de votre événement et recevoir un devis personnalisé.
                  Chaque détail compte pour créer votre moment d'exception.
                </p>
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-amber-700 hover:bg-amber-50 px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 rounded-xl"
                >
                  <a href={`mailto:${content.contact.email}`}>
                    <Mail className="w-5 h-5 mr-2" />
                    Demander un Devis Personnalisé
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
