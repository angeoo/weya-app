"use client"

import { useLanguage } from "@/components/LanguageProvider"
import { BookingForm } from "@/components/BookingForm"
import { PageHeader } from "../blocks"

export function ReservationView({ preset }: { preset?: string }) {
  const { t } = useLanguage()

  return (
    <>
      <PageHeader eyebrow={t.booking.eyebrow} title={t.booking.title} subtitle={t.booking.subtitle} />
      <section className="py-20 md:py-28 px-4 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <BookingForm preset={preset} />
        </div>
      </section>
    </>
  )
}
