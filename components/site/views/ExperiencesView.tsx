"use client"

import { useLanguage } from "@/components/LanguageProvider"
import { CtaBand, CustomMenuSection, ExperienceBlock, PageHeader, TravelSection } from "../blocks"

export function ExperiencesView() {
  const { t } = useLanguage()

  return (
    <>
      <PageHeader eyebrow={t.experiencesPage.eyebrow} title={t.experiencesPage.title} subtitle={t.experiencesPage.subtitle} />
      <section className="py-24 md:py-32 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-28 md:space-y-40">
          {t.experiences.map((experience, i) => (
            <ExperienceBlock key={experience.slug} experience={experience} reversed={i % 2 === 1} />
          ))}
        </div>
      </section>
      <CustomMenuSection />
      <TravelSection />
      <CtaBand />
    </>
  )
}
