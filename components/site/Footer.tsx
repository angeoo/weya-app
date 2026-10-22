"use client"

import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/components/LanguageProvider"

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  const links = [
    { href: "/experiences", label: t.nav.experiences },
    { href: "/bar-a-cocktails", label: t.nav.bar },
    { href: "/le-chef", label: t.nav.chef },
    { href: "/reservation", label: t.nav.booking },
    { href: "/contact", label: t.nav.contact },
  ]

  return (
    <footer className="bg-cream border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 md:py-20 grid gap-12 md:grid-cols-3">
        <div>
          <Image src="/images/weya-logo.png" alt="" width={271} height={240} className="h-16 w-auto mb-5" />
          <p className="font-serif text-2xl tracking-[0.25em] uppercase">Weya Privé</p>
          <p className="mt-4 text-sm text-stone">{t.footer.tagline}</p>
        </div>

        <div>
          <p className="eyebrow mb-5">{t.footer.navTitle}</p>
          <ul className="space-y-3 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-bronze transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5">{t.footer.contactTitle}</p>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={`mailto:${t.contact.email}`} className="hover:text-bronze transition-colors">
                {t.contact.email}
              </a>
            </li>
            <li>
              <a href={`tel:${t.contact.phone.replace(/\s/g, "")}`} className="hover:text-bronze transition-colors">
                {t.contact.phone}
              </a>
            </li>
            <li>
              <a
                href={t.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-bronze transition-colors"
              >
                Instagram {t.contact.instagram}
              </a>
            </li>
            <li className="text-stone">{t.contact.coverage}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-6 text-xs text-stone">
          © {year} Weya Privé. {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}
