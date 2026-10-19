"use client"

import Link from "next/link"
import { useLanguage } from "@/components/LanguageProvider"
import { Reveal } from "../Reveal"
import { SectionHeading } from "../SectionHeading"
import { CtaBand, ExperienceCard, Steps, WhyUs } from "../blocks"

const gallery = ["/images/galerie/1.jpg", "/images/galerie/2.jpg", "/images/galerie/3.jpg", "/images/galerie/4.jpg", "/images/galerie/5.jpg"]

export function HomeView() {
  const { t } = useLanguage()

  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[100svh] min-h-[600px] max-h-[1000px] items-center justify-center overflow-hidden">
        <img src="/images/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-espresso/45" />
        <div className="relative z-10 px-4 sm:px-6 text-center text-ivory max-w-4xl">
          <p className="text-xs uppercase tracking-[0.35em] text-ivory/85">{t.hero.eyebrow}</p>
          <h1 className="mt-6 text-[2.6rem] sm:text-7xl md:text-8xl uppercase tracking-[0.1em] sm:tracking-[0.12em] leading-none">
            {t.hero.title}
          </h1>
          <p className="mt-6 font-serif italic text-2xl md:text-3xl text-ivory/95">{t.hero.tagline}</p>
          <p className="mt-6 mx-auto max-w-xl text-base md:text-lg text-ivory/85 leading-relaxed">{t.hero.description}</p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link href="/reservation" className="btn btn-light">
              {t.hero.primaryCta}
            </Link>
            <Link
              href="/experiences"
              className="text-xs uppercase tracking-[0.25em] border-b border-ivory/70 pb-1 hover:border-ivory transition-colors"
            >
              {t.hero.secondaryCta}
            </Link>
          </div>
        </div>
      </section>

      {/* Photo strip */}
      <section aria-hidden className="py-4 sm:py-6">
        <div className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 md:grid md:grid-cols-5 md:overflow-visible">
          {gallery.map((src) => (
            <div key={src} className="aspect-[3/4] w-[60vw] shrink-0 snap-start overflow-hidden bg-sand md:w-auto">
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* Chef intro */}
      <section className="py-24 md:py-32 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          <Reveal>
            <div className="aspect-[4/5] overflow-hidden bg-sand">
              <img src="/images/chef/portrait.jpg" alt={t.chefIntro.eyebrow} loading="lazy" className="h-full w-full object-cover" />
            </div>
          </Reveal>
          <Reveal>
            <SectionHeading align="left" eyebrow={t.chefIntro.eyebrow} title={t.chefIntro.title} subtitle={t.chefIntro.excerpt} />
            <Link href="/le-chef" className="btn btn-outline mt-10">
              {t.chefIntro.cta}
            </Link>
          </Reveal>
        </div>
      </section>

      <div className="bg-cream">
        <Steps />
      </div>

      {/* Experiences preview */}
      <section className="py-24 md:py-32 px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow={t.experiencesPage.eyebrow} title={t.experiencesPage.title} subtitle={t.experiencesPage.subtitle} />
        </Reveal>
        <div className="mx-auto mt-16 md:mt-20 max-w-7xl grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {t.experiences.map((experience, i) => (
            <Reveal key={experience.slug}>
              <ExperienceCard experience={experience} />
            </Reveal>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link href="/experiences" className="btn btn-solid">
            {t.experiencesPage.allCta}
          </Link>
        </div>
      </section>

      {/* Bar teaser */}
      <section className="relative overflow-hidden">
        <img src="/images/bar/premium.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[center_60%]" />
        <div className="absolute inset-0 bg-espresso/55" />
        <Reveal className="relative z-10 mx-auto max-w-2xl px-4 sm:px-6 py-28 md:py-36 text-center text-ivory">
          <p className="text-xs uppercase tracking-[0.3em] text-ivory/85">{t.bar.eyebrow}</p>
          <h2 className="mt-5 text-4xl md:text-5xl">{t.bar.title}</h2>
          <p className="mt-6 text-base md:text-lg text-ivory/85 leading-relaxed">{t.bar.homeTeaser}</p>
          <Link href="/bar-a-cocktails" className="btn btn-light mt-10">
            {t.bar.homeCta}
          </Link>
        </Reveal>
      </section>

      <WhyUs />
      <CtaBand />
    </>
  )
}
