"use client"

import type React from "react"

import { useState, useEffect, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { CalendarDays, Loader2 } from "lucide-react"
import { enGB, fr } from "date-fns/locale"
import { toast } from "sonner"
import { createReservation, getAvailableDates } from "@/app/actions/reservations"
import { useLanguage } from "@/components/LanguageProvider"
import { getOffers, type Offer } from "@/lib/offers"

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  date: "",
  location: "",
  guests: "",
  formula: "",
  message: "",
  website: "",
}

const fieldClass =
  "h-12 rounded-none border-0 border-b border-sand bg-transparent px-0 text-base shadow-none focus-visible:ring-0 focus-visible:border-espresso"
const labelClass = "eyebrow !text-[11px]"

const pad = (n: number) => String(n).padStart(2, "0")
/** Date -> "YYYY-MM-DD" using local components (toISOString would shift the day in UTC+ timezones). */
const toYmd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const fromYmd = (s: string) => {
  const [y, m, d] = s.split("-").map(Number)
  return new Date(y, m - 1, d)
}

export function BookingForm({ preset = "" }: { preset?: string }) {
  const { t, lang } = useLanguage()
  const f = t.booking.form
  const errors = t.booking.errors

  const offers = useMemo(() => getOffers(t), [t])

  const [formData, setFormData] = useState(() => ({
    ...emptyForm,
    formula: offers.some((o) => o.slug === preset) ? preset : "",
  }))
  const [withOption, setWithOption] = useState(false)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [unavailableDates, setUnavailableDates] = useState<string[]>([])
  const [isLoadingDates, setIsLoadingDates] = useState(true)
  const [calendarOpen, setCalendarOpen] = useState(false)

  const selectedOffer = offers.find((o) => o.slug === formData.formula)
  const guestHint = selectedOffer ? selectedOffer.minGuestsLabel : f.guestsHintDefault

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

  // Bookable window: from tomorrow to one year ahead (local dates, no timezone shift)
  const minDate = useMemo(() => {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    d.setDate(d.getDate() + 1)
    return d
  }, [])
  const maxDate = useMemo(() => {
    const d = new Date(minDate)
    d.setFullYear(d.getFullYear() + 1)
    return d
  }, [minDate])

  // One event per day: dates with an active request are greyed out in the calendar
  const isDateAvailable = (dateString: string) => {
    if (!dateString) return false
    const date = fromYmd(dateString)
    return date >= minDate && date <= maxDate && !unavailableDates.includes(dateString)
  }

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return
    setFormData({ ...formData, date: toYmd(date) })
    setCalendarOpen(false)
  }

  const handleFormulaChange = (slug: string) => {
    setFormData({ ...formData, formula: slug })
    setWithOption(false)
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
      toast.error(errors.requiredFields)
      return
    }

    // Validate date availability
    if (!isDateAvailable(formData.date)) {
      toast.error(errors.dateNoLongerAvailable)
      return
    }

    const guestCount = Number.parseInt(formData.guests, 10)

    if (Number.isNaN(guestCount) || guestCount <= 0) {
      toast.error(errors.invalidGuests)
      return
    }

    if (!selectedOffer) {
      toast.error(errors.invalidSelection)
      return
    }

    if (guestCount < selectedOffer.minGuests) {
      toast.error(errors.minGuests(selectedOffer.minGuests))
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
        formula: selectedOffer.slug,
        withOption: withOption && !!selectedOffer.option,
        message: formData.message || undefined,
        language: lang,
        website: formData.website,
      })

      if (result.success) {
        toast.success(result.message)
        setFormData(emptyForm)
        setWithOption(false)
        // Reload available dates
        loadAvailableDates()
      } else {
        toast.error(result.message)
        // The date may have just been taken by someone else: refresh the calendar
        loadAvailableDates()
      }
    } catch (error) {
      toast.error(errors.generic)
    } finally {
      setIsSubmitting(false)
    }
  }

  const groups: { key: Offer["group"]; label: string }[] = [
    { key: "experiences", label: f.groupExperiences },
    { key: "bar", label: f.groupBar },
    { key: "custom", label: f.groupCustom },
  ]

  return (
    <form onSubmit={handleSubmit} className="space-y-10" noValidate>
      <div className="space-y-3">
        <Label htmlFor="formula" className={labelClass}>
          {f.formula} *
        </Label>
        <Select value={formData.formula} onValueChange={handleFormulaChange}>
          <SelectTrigger id="formula" className={`${fieldClass} w-full !h-12 justify-between`}>
            <SelectValue placeholder={f.formulaPlaceholder} />
          </SelectTrigger>
          <SelectContent className="rounded-none">
            {groups.map((group) => (
              <SelectGroup key={group.key}>
                <SelectLabel className="eyebrow !text-[10px] pt-3">{group.label}</SelectLabel>
                {offers
                  .filter((o) => o.group === group.key)
                  .map((offer) => (
                    <SelectItem key={offer.slug} value={offer.slug} className="py-2.5 text-[15px]">
                      {offer.label}
                    </SelectItem>
                  ))}
              </SelectGroup>
            ))}
          </SelectContent>
        </Select>

        {selectedOffer?.option && (
          <label className="flex items-start gap-3 pt-3 cursor-pointer">
            <Checkbox
              checked={withOption}
              onCheckedChange={(checked) => setWithOption(checked === true)}
              className="mt-0.5 rounded-none border-taupe"
            />
            <span className="text-[15px] leading-snug">
              {selectedOffer.option.label} <span className="text-bronze">{selectedOffer.option.priceLabel}</span>
              <span className="block text-sm text-stone">{selectedOffer.option.detail}</span>
            </span>
          </label>
        )}
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-3">
          <Label htmlFor="name" className={labelClass}>
            {f.name} *
          </Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            autoComplete="name"
            className={fieldClass}
            placeholder={f.namePlaceholder}
          />
        </div>
        <div className="space-y-3">
          <Label htmlFor="email" className={labelClass}>
            {f.email} *
          </Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            autoComplete="email"
            className={fieldClass}
            placeholder={f.emailPlaceholder}
          />
        </div>
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-3">
          <Label htmlFor="phone" className={labelClass}>
            {f.phone}
          </Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            autoComplete="tel"
            className={fieldClass}
            placeholder={f.phonePlaceholder}
          />
        </div>
        <div className="space-y-3">
          <Label htmlFor="date" className={`${labelClass} flex items-center gap-2`}>
            {f.date} *{isLoadingDates && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
          </Label>
          <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
            <PopoverTrigger asChild>
              <button
                id="date"
                type="button"
                disabled={isLoadingDates}
                className={`${fieldClass} flex w-full items-center justify-between text-left disabled:opacity-50 ${
                  formData.date ? "text-espresso" : "text-muted-foreground"
                }`}
              >
                {formData.date
                  ? fromYmd(formData.date).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })
                  : f.datePlaceholder}
                <CalendarDays className="h-4 w-4 text-stone" strokeWidth={1.5} />
              </button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-auto rounded-none border-sand p-2">
              <Calendar
                mode="single"
                locale={lang === "fr" ? fr : enGB}
                weekStartsOn={1}
                selected={formData.date ? fromYmd(formData.date) : undefined}
                onSelect={handleDateSelect}
                defaultMonth={formData.date ? fromYmd(formData.date) : minDate}
                startMonth={minDate}
                endMonth={maxDate}
                disabled={[{ before: minDate }, { after: maxDate }, ...unavailableDates.map(fromYmd)]}
                modifiers={{ booked: unavailableDates.map(fromYmd) }}
                modifiersClassNames={{ booked: "[&_button]:line-through" }}
                classNames={{ day_button: "rounded-none" }}
              />
            </PopoverContent>
          </Popover>
          <p className="text-sm text-stone">{f.datesWarning}</p>
        </div>
      </div>

      <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
        <div className="space-y-3">
          <Label htmlFor="guests" className={labelClass}>
            {f.guests} *
          </Label>
          <Input
            id="guests"
            type="number"
            min={selectedOffer?.minGuests ?? 1}
            max="300"
            value={formData.guests}
            onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
            required
            className={fieldClass}
            placeholder={f.guestsPlaceholder}
          />
          <p className="text-sm text-stone">{guestHint}</p>
        </div>
        <div className="space-y-3">
          <Label htmlFor="location" className={labelClass}>
            {f.location} *
          </Label>
          <Input
            id="location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            required
            autoComplete="street-address"
            className={fieldClass}
            placeholder={f.locationPlaceholder}
          />
          {/* New tab: following the link must not wipe what the visitor has already typed */}
          <p className="text-sm text-stone">
            {t.travel.formHint}{" "}
            <a
              href="/experiences#deplacement"
              target="_blank"
              rel="noopener"
              className="whitespace-nowrap border-b border-current text-espresso hover:text-bronze transition-colors"
            >
              {t.travel.formHintLink}
            </a>
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <Label htmlFor="message" className={labelClass}>
          {f.message}
        </Label>
        <Textarea
          id="message"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          rows={4}
          className="rounded-none border-sand bg-transparent text-base shadow-none focus-visible:ring-0 focus-visible:border-espresso"
          placeholder={f.messagePlaceholder}
        />
      </div>

      <div className="flex flex-col items-center gap-4 pt-2">
        <button type="submit" disabled={isSubmitting || isLoadingDates} className="btn btn-solid w-full sm:w-auto sm:min-w-72">
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              {f.submitting}
            </>
          ) : (
            f.submit
          )}
        </button>
        <p className="text-xs text-stone">* {f.required}</p>
      </div>
      {/* Honeypot: invisible to people, filled by bots; the server silently ignores such requests */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        {/* Neutral name/id: "website"-like names get filled by browser autofill and password managers */}
        <label htmlFor="wy-hp">Leave empty</label>
        <input
          id="wy-hp"
          name="wy-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          data-1p-ignore
          data-lpignore="true"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
        />
      </div>
    </form>
  )
}
