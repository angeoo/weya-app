"use client"

import Image from "next/image"
import { useLanguage } from "@/components/LanguageProvider"
import { Reveal } from "../Reveal"
import { SectionHeading } from "../SectionHeading"
import { CtaBand, PageHeader } from "../blocks"

export function ChefView() {
  const { t } = useLanguage()

  return (
    <>
      <PageHeader eyebrow={t.about.eyebrow} title={t.about.title} subtitle={t.about.subtitle} />

      <section className="py-24 md:py-32 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-2 lg:gap-20 items-start">
          <Reveal className="lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <Image src="/images/chef/portrait.jpg" alt={t.about.eyebrow} fill priority sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal className="space-y-6">
            {t.about.story.split("\n\n").map((paragraph, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "font-serif text-2xl md:text-3xl leading-snug text-espresso"
                    : "text-base md:text-lg text-stone leading-relaxed"
                }
              >
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32 px-4 sm:px-6">
        <Reveal>
          <SectionHeading title={t.about.valuesTitle} />
        </Reveal>
        <div className="mx-auto mt-16 max-w-6xl grid gap-12 md:grid-cols-3">
          {t.about.values.map((value, i) => (
            <Reveal key={value.title} className="text-center">
              <h3 className="text-3xl text-espresso">{value.title}</h3>
              <p className="mt-4 text-stone leading-relaxed max-w-xs mx-auto">{value.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
