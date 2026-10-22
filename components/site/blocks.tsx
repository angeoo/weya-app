"use client"

import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/components/LanguageProvider"
import type { BarFormula, Experience } from "@/data/content"
import { Reveal } from "./Reveal"
import { SectionHeading } from "./SectionHeading"

export const bookingHref = (slug: string) => `/reservation?formule=${slug}`

/** Header band for interior pages (offsets the fixed navigation). */
export function PageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <section className="bg-cream pt-36 pb-20 md:pt-44 md:pb-28 px-4 sm:px-6">
      <Reveal>
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} subtitle={subtitle} />
      </Reveal>
    </section>
  )
}

function IncludesList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-snug">
          <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-taupe" />
          {item}
        </li>
      ))}
    </ul>
  )
}

/** Compact card used on the home page. */
export function ExperienceCard({ experience }: { experience: Experience }) {
  const { t } = useLanguage()
  return (
    <Link href={`/experiences#${experience.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <Image
          src={experience.image}
          alt={experience.title}
          fill
          sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
        />
      </div>
      <h3 className="mt-6 text-2xl md:text-3xl text-espresso">{experience.title}</h3>
      <p className="mt-2 text-sm text-stone">{experience.priceLabel}</p>
      <span className="mt-4 inline-block text-xs uppercase tracking-[0.2em] border-b border-espresso pb-1 group-hover:text-bronze group-hover:border-bronze transition-colors">
        {t.experiencesPage.previewCta}
      </span>
    </Link>
  )
}

/** Full detailed block used on /experiences, alternating image side. */
export function ExperienceBlock({ experience, reversed }: { experience: Experience; reversed: boolean }) {
  const { t } = useLanguage()
  return (
    <article id={experience.slug} className="scroll-mt-28 grid gap-10 lg:gap-20 lg:grid-cols-2 items-center">
      <Reveal className={reversed ? "lg:order-2" : ""}>
        <div className="relative aspect-[4/5] overflow-hidden bg-sand">
          <Image src={experience.image} alt={experience.title} fill sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </Reveal>

      <Reveal>
        <h2 className="text-4xl md:text-5xl text-espresso">{experience.title}</h2>
        <p className="mt-3 font-serif italic lining-nums text-xl md:text-2xl text-bronze">{experience.priceLabel}</p>
        <p className="mt-6 text-base md:text-lg text-stone leading-relaxed">{experience.description}</p>

        <p className="eyebrow mt-10 mb-5">{experience.includesLabel}</p>
        <IncludesList items={experience.includes} />

        {experience.note && <p className="mt-8 text-[15px] italic text-stone leading-relaxed">{experience.note}</p>}

        {experience.option && (
          <div className="mt-8 border-l border-taupe pl-5">
            <p className="text-[15px]">
              <span className="font-normal">
                {t.experiencesPage.optionPrefix} {experience.option.label}
              </span>{" "}
              : {experience.option.priceLabel}
            </p>
            <p className="mt-1 text-sm text-stone">{experience.option.detail}</p>
          </div>
        )}

        <p className="mt-8 text-sm uppercase tracking-[0.15em] text-espresso">{experience.minGuestsLabel}</p>

        <Link href={bookingHref(experience.slug)} className="btn btn-solid mt-8">
          {experience.quoteOnly ? t.experiencesPage.quoteCta : t.experiencesPage.bookCta}
        </Link>
      </Reveal>
    </article>
  )
}

export function BarFormulaCard({ formula }: { formula: BarFormula }) {
  const { t } = useLanguage()
  return (
    <article className="flex flex-col bg-ivory h-full">
      <div className="relative aspect-square overflow-hidden bg-sand">
        <Image
          src={formula.image}
          alt={formula.name}
          fill
          sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="eyebrow">{formula.duration}</p>
        <h3 className="mt-3 text-3xl text-espresso">{formula.name}</h3>
        <p className="mt-2 font-serif italic lining-nums text-xl text-bronze">{formula.priceLabel}</p>
        <ul className="mt-6 space-y-2.5 flex-1">
          {formula.includes.map((item) => (
            <li key={item} className="flex gap-3 text-[15px]">
              <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-taupe" />
              {item}
            </li>
          ))}
        </ul>
        <Link href={bookingHref(formula.slug)} className="btn btn-outline mt-8 w-full">
          {t.bar.bookCta}
        </Link>
      </div>
    </article>
  )
}

export function CustomMenuSection() {
  const { t } = useLanguage()
  return (
    <section id="sur-mesure" className="scroll-mt-28 bg-cream py-24 md:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-2 items-center">
        <Reveal>
          <p className="eyebrow mb-5">{t.custom.eyebrow}</p>
          <h2 className="text-4xl md:text-5xl text-espresso">{t.custom.title}</h2>
          <div className="mt-7 h-px w-16 bg-taupe" />
          <p className="mt-7 text-base md:text-lg text-stone leading-relaxed">{t.custom.intro}</p>
          <div className="mt-6">
            <IncludesList items={t.custom.criteria} />
          </div>
          <p className="mt-8 text-sm uppercase tracking-[0.15em]">{t.custom.note}</p>
          <Link href={bookingHref("sur-mesure")} className="btn btn-solid mt-8">
            {t.custom.cta}
          </Link>
        </Reveal>
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden bg-sand">
            <Image src={t.custom.image} alt={t.custom.title} fill sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Steps() {
  const { t } = useLanguage()
  return (
    <section className="py-24 md:py-32 px-4 sm:px-6">
      <Reveal>
        <SectionHeading eyebrow={t.steps.eyebrow} title={t.steps.title} />
      </Reveal>
      <ol className="mx-auto mt-16 md:mt-20 max-w-6xl grid gap-12 md:grid-cols-3 md:gap-10">
        {t.steps.items.map((step, i) => (
          <li key={step.title}>
            <Reveal className="text-center">
              <span className="font-serif text-6xl text-bronze">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-2xl md:text-3xl text-espresso">{step.title}</h3>
              <p className="mt-4 text-stone leading-relaxed max-w-xs mx-auto">{step.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function WhyUs() {
  const { t } = useLanguage()
  return (
    <section className="bg-cream py-24 md:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal>
          <SectionHeading align="left" eyebrow={t.why.eyebrow} title={t.why.title} />
        </Reveal>
        <ol className="divide-y divide-sand border-y border-sand">
          {t.why.items.map((item, i) => (
            <li key={item.title}>
              <Reveal className="flex gap-6 md:gap-10 py-7">
                <span className="font-serif text-2xl text-bronze w-8 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-2xl text-espresso">{item.title}</h3>
                  <p className="mt-2 text-stone leading-relaxed">{item.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** Travel fee policy (distance-based rates and conditions). Anchored at #deplacement. */
export function TravelSection({ className = "" }: { className?: string }) {
  const { t } = useLanguage()
  const tr = t.travel
  return (
    <section id="deplacement" className={`scroll-mt-28 py-24 md:py-32 px-4 sm:px-6 ${className}`}>
      <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20 items-start">
        <Reveal>
          <SectionHeading align="left" eyebrow={tr.eyebrow} title={tr.title} subtitle={tr.intro} />
        </Reveal>
        <Reveal>
          <p className="eyebrow mb-5">{tr.ratesTitle}</p>
          <table className="w-full border-collapse border-t border-sand">
            <thead className="sr-only">
              <tr>
                <th scope="col">{tr.distanceLabel}</th>
                <th scope="col">{tr.feeLabel}</th>
              </tr>
            </thead>
            <tbody>
              {tr.rates.map((rate, i) => (
                <tr key={rate.distance} className="border-b border-sand">
                  <td className="py-4 pr-6 lining-nums text-[15px] text-espresso">{rate.distance}</td>
                  <td
                    className={`py-4 text-right font-serif lining-nums text-xl ${i === 0 ? "italic text-bronze" : "text-espresso"}`}
                  >
                    {rate.fee}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>

      <div className="mx-auto mt-16 md:mt-20 max-w-6xl grid gap-10 md:grid-cols-3 md:gap-12">
        {tr.notes.map((note) => (
          <Reveal key={note.title}>
            <div className="h-px w-10 bg-taupe" />
            <h3 className="mt-6 text-2xl text-espresso">{note.title}</h3>
            <p className="mt-3 text-[15px] text-stone leading-relaxed">{note.text}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mx-auto mt-16 md:mt-20 max-w-3xl text-center">
        <p className="font-serif italic text-xl md:text-2xl text-espresso leading-snug">{tr.guarantee}</p>
      </Reveal>
    </section>
  )
}

export function CtaBand() {
  const { t } = useLanguage()
  return (
    <section className="py-24 md:py-32 px-4 sm:px-6 text-center">
      <Reveal className="mx-auto max-w-2xl">
        <h2 className="text-4xl md:text-5xl text-espresso">{t.ctaBand.title}</h2>
        <p className="mt-6 text-base md:text-lg text-stone leading-relaxed">{t.ctaBand.description}</p>
        <Link href="/reservation" className="btn btn-solid mt-10">
          {t.ctaBand.cta}
        </Link>
      </Reveal>
    </section>
  )
}
