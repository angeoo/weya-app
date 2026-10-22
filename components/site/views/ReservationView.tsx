"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { useLanguage } from "@/components/LanguageProvider"
import { BookingForm } from "@/components/BookingForm"
import { PageHeader } from "../blocks"

/** Pre-selects the offer from ?formule=slug (links from the experience and bar pages). */
function PresetBookingForm() {
  const preset = useSearchParams().get("formule") ?? undefined
  return <BookingForm preset={preset} />
}

export function ReservationView() {
  const { t } = useLanguage()

  return (
    <>
      <PageHeader eyebrow={t.booking.eyebrow} title={t.booking.title} subtitle={t.booking.subtitle} />
      <section className="py-20 md:py-28 px-4 sm:px-6">
        <div className="mx-auto max-w-3xl">
          {/* Suspense keeps the page statically prerendered; the fallback is the same form without preset */}
          <Suspense fallback={<BookingForm />}>
            <PresetBookingForm />
          </Suspense>
        </div>
      </section>
    </>
  )
}
