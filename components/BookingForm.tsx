"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, MapPin, Users, Send, ChefHat, Utensils } from "lucide-react"

interface BookingFormProps {
  content: any
}

export function BookingForm({ content }: BookingFormProps) {
  const [formData, setFormData] = useState({
    date: "",
    location: "",
    guests: "",
    formula: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = `Demande de réservation - ${formData.formula}`
    const body = `Date: ${formData.date}%0ALieu: ${formData.location}%0ANombre d'invités: ${formData.guests}%0AFormule: ${formData.formula}%0AMessage: ${formData.message}`
    window.open(`mailto:sarahweya@yahoo.fr?subject=${subject}&body=${body}`)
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
                    <Label htmlFor="date" className="flex items-center gap-2 text-amber-900 font-semibold text-lg">
                      <Calendar className="w-5 h-5 text-amber-600" />
                      {content.booking.form.date}
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                      className="border-2 border-amber-200 focus:border-amber-500 focus:ring-amber-500 rounded-xl py-3 text-lg"
                    />
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="guests" className="flex items-center gap-2 text-amber-900 font-semibold text-lg">
                      <Users className="w-5 h-5 text-amber-600" />
                      {content.booking.form.guests}
                    </Label>
                    <Input
                      id="guests"
                      type="number"
                      min="1"
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      required
                      className="border-2 border-amber-200 focus:border-amber-500 focus:ring-amber-500 rounded-xl py-3 text-lg"
                      placeholder="Nombre de convives"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="location" className="flex items-center gap-2 text-amber-900 font-semibold text-lg">
                    <MapPin className="w-5 h-5 text-amber-600" />
                    {content.booking.form.location}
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
                    {content.booking.form.formula}
                  </Label>
                  <Select onValueChange={(value) => setFormData({ ...formData, formula: value })}>
                    <SelectTrigger className="border-2 border-amber-200 focus:border-amber-500 focus:ring-amber-500 rounded-xl py-3 text-lg">
                      <SelectValue placeholder="Sélectionnez votre expérience culinaire" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      {content.booking.formulas.map((formula: string, index: number) => (
                        <SelectItem key={index} value={formula} className="text-lg py-3">
                          {formula}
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
                  className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white py-4 text-xl font-semibold rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  <Send className="w-6 h-6 mr-3" />
                  {content.booking.form.submit}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
