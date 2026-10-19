import type { PricedOption, SiteContent } from "@/data/content"

/** A bookable offer, derived from the site content. Shared by the booking form and the server. */
export interface Offer {
  slug: string
  label: string
  group: "experiences" | "bar" | "custom"
  /** Per-person base price in euros (0 = on quotation). */
  price: number
  minGuests: number
  minGuestsLabel: string
  option?: PricedOption
}

export function getOffers(t: SiteContent): Offer[] {
  return [
    ...t.experiences.map((e) => ({
      slug: e.slug,
      label: `${e.title} · ${e.priceLabel}`,
      group: "experiences" as const,
      price: e.price,
      minGuests: e.minGuests,
      minGuestsLabel: e.minGuestsLabel,
      option: e.option,
    })),
    ...t.bar.formulas.map((b) => ({
      slug: b.slug,
      label: `${b.name} · ${b.priceLabel}`,
      group: "bar" as const,
      price: b.price,
      minGuests: t.bar.minGuests,
      minGuestsLabel: t.bar.minGuestsLabel,
      option: t.bar.option,
    })),
    {
      slug: "sur-mesure",
      label: t.custom.selectLabel,
      group: "custom" as const,
      price: 0,
      minGuests: 1,
      minGuestsLabel: t.custom.note,
    },
  ]
}

/** Human-readable label stored on the reservation and shown in emails. */
export function offerLabel(offer: Offer, withOption: boolean) {
  return withOption && offer.option
    ? `${offer.label} + ${offer.option.label} (${offer.option.priceLabel})`
    : offer.label
}

/** Estimated total in euros, always computed from trusted offer data (never from client input). */
export function estimateTotal(offer: Offer, withOption: boolean, guests: number) {
  const perPerson = offer.price + (withOption && offer.option ? offer.option.price : 0)
  return perPerson * guests
}
