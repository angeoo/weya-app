"use client"

import { useLanguage } from "@/components/LanguageProvider"
import { Reveal } from "../Reveal"
import { BarFormulaCard, CtaBand, PageHeader, TravelSection } from "../blocks"

export function BarView() {
  const { t } = useLanguage()

  return (
    <>
      <PageHeader eyebrow={t.bar.eyebrow} title={t.bar.title} subtitle={t.bar.subtitle} />
      <section className="bg-cream pb-24 md:pb-32 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.bar.formulas.map((formula, i) => (
            <Reveal key={formula.slug} className="h-full">
              <BarFormulaCard formula={formula} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-16 max-w-2xl text-center">
          <p className="font-serif text-2xl md:text-3xl text-espresso">
            {t.bar.option.label} <span className="italic lining-nums text-bronze">{t.bar.option.priceLabel}</span>
          </p>
          <p className="mt-2 text-stone">{t.bar.option.detail}</p>
          <div className="mx-auto my-8 h-px w-16 bg-taupe" />
          <p className="text-sm uppercase tracking-[0.15em]">{t.bar.minGuestsLabel}</p>
        </Reveal>
      </section>
      <TravelSection />
      <CtaBand />
    </>
  )
}
