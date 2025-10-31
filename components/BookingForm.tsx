"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, MapPin, Users, Send, ChefHat, Utensils, Loader2, AlertCircle } from "lucide-react"
import { toast } from "sonner"
import { createReservation, getAvailableDates } from "@/app/actions/reservations"
import { serializeForClient } from "@/utils/mongo-serialize"
import { CreateReservationResult } from "@/types/reservation"

interface BookingFormProps {
  content: any
}

export function BookingForm({ content }: BookingFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    location: "",
    guests: "",
    formula: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [unavailableDates, setUnavailableDates] = useState<string[]>([])
  const [isLoadingDates, setIsLoadingDates] = useState(true)
  const [dateError, setDateError] = useState("")
  const isFrench = content?.nav?.home === "Accueil"

  const menusRequiringTwenty = new Set(["menu50", "menu120", "cocktailDinner", "wedding"])

  const formulaOptions = [
    { value: "brunch", label: `${content.menus.brunch.title} - ${content.menus.brunch.price}` },
    { value: "brunchSimple", label: `${content.menus.brunchSimple.title} - ${content.menus.brunchSimple.price}` },
    { value: "menu50", label: `${content.menus.menu50.title} - ${content.menus.menu50.price}` },
    { value: "menu120", label: `${content.menus.menu120.title} - ${content.menus.menu120.price}` },
    { value: "wedding", label: `${content.menus.wedding.title} - ${content.menus.wedding.price}` },
    { value: "cocktailDinner", label: `${content.menus.cocktailDinner.title} - ${content.menus.cocktailDinner.price}` },
    ...(Array.isArray(content.cocktails?.formulas)
      ? content.cocktails.formulas.map((formula: any, index: number) => ({
          value: `cocktail-${index}`,
          label: `${formula.name} - ${formula.price}`,
        }))
      : []),
    { value: "wineOptions", label: `${content.menus.wineOptions.title} - ${content.menus.wineOptions.price}` },
  ]

  const formulaPlaceholder = isFrench ? "Sélectionnez votre expérience culinaire" : "Choose your culinary experience"
  const guestHint = menusRequiringTwenty.has(formData.formula)
    ? isFrench
      ? "💡 Ce menu nécessite au minimum 20 convives."
      : "💡 This menu requires at least 20 guests."
    : isFrench
      ? "💡 Indiquez le nombre de convives estimé pour votre événement."
      : "💡 Enter your estimated guest count for the event."

  // Load available dates on component mount
  useEffect(() => {
    loadAvailableDates()
  }, [])

  const loadAvailableDates = async () => {
    setIsLoadingDates(true)
    try {
      const result = await getAvailableDates()
      if (result.success) {
        setUnavailableDates(result.unavailableDates || [])
      }
    } catch (error) {
      console.error("Error loading available dates:", error)
    } finally {
      setIsLoadingDates(false)
    }
  }

  // Check if a date is available
  const isDateAvailable = (dateString: string) => {
    if (!dateString) return true

    const date = new Date(dateString)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    // Disable past dates
    if (date < today) return false

    // Disable unavailable dates
    if (unavailableDates.includes(dateString)) return false

    return true
  }

  // Generate minimum date (tomorrow)
  const getMinDate = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow.toISOString().split("T")[0]
  }

  // Generate maximum date (1 year from now)
  const getMaxDate = () => {
    const maxDate = new Date()
    maxDate.setFullYear(maxDate.getFullYear() + 1)
    return maxDate.toISOString().split("T")[0]
  }

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedDate = e.target.value
    setDateError("")

    if (selectedDate && !isDateAvailable(selectedDate)) {
      setDateError(
        isFrench
          ? "Cette date n'est pas disponible. Veuillez choisir une autre date."
          : "This date is not available. Please choose another date.",
      )
      return
    }

    setFormData({ ...formData, date: selectedDate })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate required fields
    if (
      !formData.name ||
      !formData.email ||
      !formData.date ||
      !formData.location ||
      !formData.guests ||
      !formData.formula
    ) {
      toast.error(isFrench ? "Veuillez remplir tous les champs obligatoires." : "Please fill in all required fields.")
      return
    }

    // Validate date availability
    if (!isDateAvailable(formData.date)) {
      toast.error(
        isFrench ? "La date sélectionnée n'est plus disponible." : "The selected date is no longer available.",
      )
      return
    }

    const guestCount = Number.parseInt(formData.guests, 10)

    if (Number.isNaN(guestCount) || guestCount <= 0) {
      toast.error(
        isFrench ? "Veuillez indiquer un nombre de convives valide." : "Please provide a valid guest count.",
      )
      return
    }

    const selectedFormula = formulaOptions.find((option) => option.value === formData.formula)
    if (!selectedFormula) {
      toast.error(isFrench ? "Sélection invalide." : "Invalid selection.")
      return
    }

    if (menusRequiringTwenty.has(formData.formula) && guestCount < 20) {
      toast.error(
        isFrench ? "Les menus nécessitent un minimum de 20 convives." : "Menus require a minimum of 20 guests.",
      )
      return
    }

    setIsSubmitting(true)

    try {
      const result = await createReservation({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || undefined,
        event_date: formData.date,
        location: formData.location,
        guests: guestCount,
        formula: selectedFormula.label,
        message: formData.message || undefined,
        language: isFrench ? "fr" : "en",
      })
      
      const deserializedResult = serializeForClient<CreateReservationResult>(result);
      if (deserializedResult.success) {
        toast.success(deserializedResult.message)
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          date: "",
          location: "",
          guests: "",
          formula: "",
          message: "",
        });
        // Reload available dates
        loadAvailableDates()
      } else {
        toast.error(deserializedResult.message)
      }
    } catch (error) {
      toast.error(
        isFrench ? "Une erreur est survenue. Veuillez réessayer." : "An error occurred. Please try again.",
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="booking" className="py-20 bg-gradient-to-b from-amber-50/30 to-cream-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 text-amber-700">
              <div className="w-8 h-0.5 bg-amber-600"></div>
              <Utensils className="w-5 h-5" />
              <div className="w-8 h-0.5 bg-amber-600"></div>
            </div>
            <h2 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-amber-900">{content.booking.title}</h2>
            <p className="text-xl text-amber-700 max-w-3xl mx-auto">{content.booking.subtitle}</p>
          </div>

          <Card className="shadow-2xl border-0 bg-white overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-amber-600 to-amber-700 text-white text-center py-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <ChefHat className="w-8 h-8" />
                <CardTitle className="font-serif text-3xl font-bold">Réservation Gastronomique</CardTitle>
              </div>
              <p className="text-amber-100">Créons ensemble votre expérience culinaire unique</p>
            </CardHeader>

            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="name" className="flex items-center gap-2 text-amber-900 font-semibold text-lg">
                      <ChefHat className="w-5 h-5 text-amber-600" />
                      Nom complet *
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="border-2 border-amber-200 focus:border-amber-500 focus:ring-amber-500 rounded-xl py-3 text-lg"
                      placeholder="Votre nom complet"
                    />
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="email" className="flex items-center gap-2 text-amber-900 font-semibold text-lg">
                      <Send className="w-5 h-5 text-amber-600" />
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="border-2 border-amber-200 focus:border-amber-500 focus:ring-amber-500 rounded-xl py-3 text-lg"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="phone" className="flex items-center gap-2 text-amber-900 font-semibold text-lg">
                    📱 Téléphone
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="border-2 border-amber-200 focus:border-amber-500 focus:ring-amber-500 rounded-xl py-3 text-lg"
                    placeholder="06 12 34 56 78"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="date" className="flex items-center gap-2 text-amber-900 font-semibold text-lg">
                      <Calendar className="w-5 h-5 text-amber-600" />
                      {content.booking.form.date} *{isLoadingDates && <Loader2 className="w-4 h-4 animate-spin ml-2" />}
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={handleDateChange}
                      required
                      disabled={isLoadingDates}
                      min={getMinDate()}
                      max={getMaxDate()}
                      className={`border-2 focus:ring-amber-500 rounded-xl py-3 text-lg ${
                        dateError ? "border-red-500 focus:border-red-500" : "border-amber-200 focus:border-amber-500"
                      }`}
                    />
                    {dateError && (
                      <div className="flex items-center gap-2 text-red-600 text-sm">
                        <AlertCircle className="w-4 h-4" />
                        {dateError}
                      </div>
                    )}
                    {unavailableDates.length > 0 && !dateError && (
                      <p className="text-sm text-amber-600">
                        ⚠️ Certaines dates peuvent être indisponibles selon la capacité
                      </p>
                    )}
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="guests" className="flex items-center gap-2 text-amber-900 font-semibold text-lg">
                      <Users className="w-5 h-5 text-amber-600" />
                      {content.booking.form.guests} *
                    </Label>
                    <Input
                      id="guests"
                      type="number"
                      min="1"
                      max="100"
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      required
                      className="border-2 border-amber-200 focus:border-amber-500 focus:ring-amber-500 rounded-xl py-3 text-lg"
                      placeholder="Nombre de convives"
                    />
                    <p className="text-sm text-amber-600">{guestHint}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="location" className="flex items-center gap-2 text-amber-900 font-semibold text-lg">
                    <MapPin className="w-5 h-5 text-amber-600" />
                    {content.booking.form.location} *
                  </Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                    className="border-2 border-amber-200 focus:border-amber-500 focus:ring-amber-500 rounded-xl py-3 text-lg"
                    placeholder="Adresse complète de l'événement"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="formula" className="text-amber-900 font-semibold text-lg">
                    {content.booking.form.formula} *
                  </Label>
                  <Select
                    value={formData.formula}
                    onValueChange={(value) => setFormData({ ...formData, formula: value })}
                  >
                    <SelectTrigger className="border-2 border-amber-200 focus:border-amber-500 focus:ring-amber-500 rounded-xl py-3 text-lg">
                      <SelectValue placeholder={formulaPlaceholder} />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      {formulaOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value} className="text-lg py-3">
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="message" className="text-amber-900 font-semibold text-lg">
                    {content.booking.form.message}
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    className="border-2 border-amber-200 focus:border-amber-500 focus:ring-amber-500 rounded-xl text-lg"
                    placeholder="Allergies, préférences alimentaires, occasions spéciales, demandes particulières..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting || isLoadingDates || !!dateError}
                  className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white py-4 text-xl font-semibold rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="w-6 h-6 mr-3" />
                      {content.booking.form.submit}
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
