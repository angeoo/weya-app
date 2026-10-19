"use client"

import Link from "next/link"
import { useLanguage } from "@/components/LanguageProvider"
import { Reveal } from "../Reveal"
import { PageHeader } from "../blocks"

export function ContactView() {
  const { t } = useLanguage()
  const c = t.contact

  const items = [
    { label: c.emailLabel, value: c.email, href: `mailto:${c.email}` },
    { label: c.phoneLabel, value: c.phone, href: `tel:${c.phone.replace(/\s/g, "")}` },
    { label: c.instagramLabel, value: c.instagram, href: c.instagramUrl, external: true },
    { label: c.coverageLabel, value: c.coverage },
  ]

  return (
    <>
      <PageHeader eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
      <section className="py-24 md:py-32 px-4 sm:px-6">
        <dl className="mx-auto max-w-3xl divide-y divide-sand border-y border-sand">
          {items.map((item, i) => (
            <Reveal key={item.label} className="grid gap-2 py-8 sm:grid-cols-[200px_1fr] sm:items-baseline">
              <dt className="eyebrow">{item.label}</dt>
              <dd className="font-serif text-2xl md:text-3xl text-espresso break-words">
                {item.href ? (
                  <a
                    href={item.href}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="hover:text-bronze transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </Reveal>
          ))}
        </dl>
        <div className="mt-16 text-center">
          <Link href="/reservation" className="btn btn-solid">
            {c.cta}
          </Link>
        </div>
      </section>
    </>
  )
}
