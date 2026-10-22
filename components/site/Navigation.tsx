"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useLanguage } from "@/components/LanguageProvider"
import { LanguageToggle } from "@/components/LanguageToggle"

export function Navigation() {
  const { t } = useLanguage()
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/experiences", label: t.nav.experiences },
    { href: "/bar-a-cocktails", label: t.nav.bar },
    { href: "/le-chef", label: t.nav.chef },
    { href: "/contact", label: t.nav.contact },
  ]

  // Transparent over the home hero until the user scrolls
  const overHero = pathname === "/" && !isScrolled
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        overHero ? "bg-transparent text-ivory" : "bg-ivory/95 backdrop-blur border-b border-border text-espresso"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-3 font-serif text-xl sm:text-2xl tracking-[0.25em] uppercase">
          <Image src="/images/weya-logo.png" alt="" width={271} height={240} priority className="h-11 w-auto" />
          <span>Weya Privé</span>
        </Link>

        <ul className="hidden lg:flex items-center gap-9">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`text-xs uppercase tracking-[0.2em] pb-1 border-b transition-colors ${
                  isActive(link.href) ? "border-current" : "border-transparent hover:border-current"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-6">
          <LanguageToggle light={overHero} />
          <Link href="/reservation" className={`btn ${overHero ? "btn-light" : "btn-solid"} !px-6 !py-3`}>
            {t.nav.booking}
          </Link>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button type="button" className="lg:hidden p-2 -mr-2" aria-label={t.nav.menu}>
              <Menu className="h-6 w-6" strokeWidth={1.25} />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:max-w-sm bg-ivory border-l border-border p-8">
            <SheetTitle className="flex items-center gap-3 font-serif text-xl tracking-[0.25em] uppercase font-normal">
              <Image src="/images/weya-logo.png" alt="" width={271} height={240} className="h-10 w-auto" />
              Weya Privé
            </SheetTitle>
            <ul className="mt-12 flex flex-col gap-6">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`font-serif text-3xl ${isActive(link.href) ? "text-espresso" : "text-stone"}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-6">
              <Link href="/reservation" onClick={() => setOpen(false)} className="btn btn-solid w-full">
                {t.nav.booking}
              </Link>
              <LanguageToggle />
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}
