"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useLanguage } from "@/components/LanguageProvider"
import { Reveal } from "../Reveal"
import { SectionHeading } from "../SectionHeading"
import { CtaBand, ExperienceCard, Steps, WhyUs } from "../blocks"

// public/images/galerie/13.jpg and 14.jpg are byte-identical copies of 6.jpg and 7.jpg, so they are left out
const gallery = Array.from({ length: 12 }, (_, i) => `/images/galerie/${i + 1}.jpg`)

export function HomeView() {
  const { t, lang } = useLanguage()
  const stripRef = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  // Tracks whether the strip is at either end, to hide the matching arrow
  const updateEdges = () => {
    const strip = stripRef.current
    if (!strip) return
    setEdges({ start: strip.scrollLeft <= 4, end: strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 4 })
  }
  useEffect(() => {
    updateEdges()
    window.addEventListener("resize", updateEdges)
    return () => window.removeEventListener("resize", updateEdges)
  }, [])

  // Scrolls by ~one photo; snap-x aligns the result on the next/previous image
  const scrollStrip = (dir: -1 | 1) => {
    const strip = stripRef.current
    const item = strip?.firstElementChild as HTMLElement | null
    if (strip && item) strip.scrollBy({ left: dir * (item.offsetWidth + 24), behavior: "smooth" })
  }

  return (
    <>
      {/* Hero */}
      {/* Portrait photo: full-bleed on mobile, right half on desktop (a full-width cover crops it to the torso) */}
      <section className="relative flex h-[100svh] min-h-[600px] max-h-[1000px] items-center overflow-hidden bg-espresso">
        <div className="absolute inset-y-0 right-0 w-full lg:w-1/2">
          <Image
            src="/images/hero.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[50%_25%]"
          />
        </div>
        <div className="absolute inset-0 bg-espresso/45 lg:left-1/2 lg:bg-transparent lg:bg-linear-to-r lg:from-espresso lg:via-espresso/15 lg:to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 text-center lg:text-left text-ivory">
          <div className="mx-auto max-w-4xl lg:mx-0 lg:max-w-[45%]">
            <p className="text-xs uppercase tracking-[0.35em] text-ivory/85">{t.hero.eyebrow}</p>
            <h1 className="mt-6 text-[2.6rem] sm:text-7xl md:text-8xl lg:text-7xl xl:text-8xl uppercase tracking-[0.1em] sm:tracking-[0.12em] leading-none">
              {t.hero.title}
            </h1>
            <p className="mt-6 font-serif italic text-2xl md:text-3xl text-ivory/95">{t.hero.tagline}</p>
            <p className="mt-6 mx-auto lg:mx-0 max-w-xl text-base md:text-lg text-ivory/85 leading-relaxed">{t.hero.description}</p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6">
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
        </div>
      </section>

      {/* Photo strip: horizontal scroll at every size; arrows for mouse users (a wheel scrolls vertically) */}
      <section className="group relative py-4 sm:py-6">
        <div
          ref={stripRef}
          onScroll={updateEdges}
          className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth px-4 sm:px-6 scroll-px-4 sm:scroll-px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {gallery.map((src) => (
            <div key={src} className="relative aspect-[3/4] w-[60vw] sm:w-[40vw] md:w-[30vw] lg:w-[24vw] shrink-0 snap-start overflow-hidden bg-sand">
              <Image
                src={src}
                alt=""
                fill
                sizes="(min-width: 1024px) 24vw, (min-width: 768px) 30vw, (min-width: 640px) 40vw, 60vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        {/* Arrows: hidden until the strip is hovered (or an arrow is keyboard-focused), and at the matching end */}
        {([-1, 1] as const).map((dir) => {
          const atEdge = dir < 0 ? edges.start : edges.end
          return (
            <button
              key={dir}
              type="button"
              onClick={() => scrollStrip(dir)}
              disabled={atEdge}
              aria-label={dir < 0 ? (lang === "fr" ? "Photos précédentes" : "Previous photos") : lang === "fr" ? "Photos suivantes" : "Next photos"}
              className={`hidden md:flex absolute top-1/2 -translate-y-1/2 ${dir < 0 ? "left-8 lg:left-10" : "right-8 lg:right-10"} h-14 w-14 items-center justify-center rounded-full bg-ivory/75 text-espresso shadow-[0_8px_30px_rgba(43,36,32,0.18)] ring-1 ring-ivory/60 backdrop-blur-md transition-all duration-300 ease-out opacity-0 ${dir < 0 ? "translate-x-2" : "-translate-x-2"} group-hover:opacity-100 group-hover:translate-x-0 focus-visible:opacity-100 focus-visible:translate-x-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso hover:bg-ivory hover:scale-105 disabled:pointer-events-none disabled:!opacity-0`}
            >
              {dir < 0 ? (
                <ChevronLeft className="h-5 w-5 -translate-x-px" strokeWidth={1} />
              ) : (
                <ChevronRight className="h-5 w-5 translate-x-px" strokeWidth={1} />
              )}
            </button>
          )
        })}
      </section>

      {/* Chef intro */}
      <section className="py-24 md:py-32 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <Image src="/images/chef/portrait.jpg" alt={t.chefIntro.eyebrow} fill sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw" className="object-cover" />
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
        <Image src="/images/bar/premium.jpg" alt="" fill sizes="100vw" className="object-cover object-[center_60%]" />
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
