// Shared brand tokens and HTML helpers for server-rendered HTML (emails, admin pages).
// Mirrors the site palette defined in app/globals.css.

export const C = {
  ivory: "#ffffff",
  cream: "#f2e2c4",
  sand: "#dfc699",
  taupe: "#b08a5a",
  bronze: "#6b5440",
  espresso: "#2b2420",
  stone: "#5f5249",
  danger: "#b42318",
}
export const SERIF = "'Cormorant Garamond', Georgia, 'Times New Roman', serif"
export const SANS = "'Jost', 'Helvetica Neue', Helvetica, Arial, sans-serif"
export const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Jost:wght@300;400&display=swap"

/** Escapes a value for safe interpolation into HTML text or attribute values. */
export const esc = (value: unknown) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string,
  )
export const escMultiline = (value: unknown) => esc(value).replace(/\r?\n/g, "<br/>")

export const siteUrl = () =>
  process.env.NEXT_PUBLIC_BASE_URL ||
  process.env.APP_BASE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://weya-privee.fr")

/** Formats a "YYYY-MM-DD" date as a long, escaped label. */
export const formatDate = (iso: string, language: "fr" | "en") => {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return esc(iso)
  return date.toLocaleDateString(language === "fr" ? "fr-FR" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}

export const formatPrice = (amount: number, language: "fr" | "en") =>
  new Intl.NumberFormat(language === "fr" ? "fr-FR" : "en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(amount)
