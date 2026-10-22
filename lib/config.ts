import "server-only"

// Centralized configuration helpers

/**
 * Reads an env var, dropping surrounding whitespace and quotes. Values pasted into a hosting
 * dashboard often carry a trailing newline or quotes; in an API key that makes the Authorization
 * header invalid, so the request fails before reaching Resend (and nothing shows in its logs).
 */
export const env = (name: string) => process.env[name]?.trim().replace(/^(["'])(.*)\1$/, "$2").trim() || undefined

export const RESEND_API_KEY = env("RESEND_API_KEY")
export const RESEND_FROM = env("RESEND_FROM") || "onboarding@resend.dev";

const adminEmailSource = env("RESERVATIONS_ADMIN_EMAILS") || env("RESERVATIONS_ADMIN_EMAIL") || env("ADMIN_EMAIL") || ""

const parsedAdminEmails = adminEmailSource
  .split(",")
  .map((email) => email.trim())
  .filter(Boolean)

export const ADMIN_EMAILS = parsedAdminEmails.length > 0 ? parsedAdminEmails : ["admin@example.com"]

export const ADMIN_EMAIL = ADMIN_EMAILS[0] || "admin@example.com"

// Fallbacks keep local dev running but break delivery in production: the Resend test sender only
// delivers to the Resend account owner, and admin@example.com reaches nobody. Make it visible.
if (!RESEND_API_KEY) console.error("[email] RESEND_API_KEY is not set: no email can be sent")
if (!env("RESEND_FROM")) console.warn("[email] RESEND_FROM is not set: using onboarding@resend.dev (test sender)")
if (parsedAdminEmails.length === 0)
  console.warn("[email] RESERVATIONS_ADMIN_EMAILS is not set: admin notifications go to admin@example.com")

export function fromAddress(label = "Weya Privé") {
  return `${label} <${RESEND_FROM}>`;
}
