import "server-only"

// Centralized configuration helpers

export const RESEND_FROM = process.env.RESEND_FROM || "onboarding@resend.dev";

const adminEmailSource =
  process.env.RESERVATIONS_ADMIN_EMAILS ||
  process.env.RESERVATIONS_ADMIN_EMAIL ||
  process.env.ADMIN_EMAIL ||
  ""

const parsedAdminEmails = adminEmailSource
  .split(",")
  .map((email) => email.trim())
  .filter(Boolean)

export const ADMIN_EMAILS = parsedAdminEmails.length > 0 ? parsedAdminEmails : ["admin@example.com"]

export const ADMIN_EMAIL = ADMIN_EMAILS[0] || "admin@example.com"

// Fallbacks keep local dev running but break delivery in production: the Resend test sender only
// delivers to the Resend account owner, and admin@example.com reaches nobody. Make it visible.
if (!process.env.RESEND_API_KEY) console.error("[email] RESEND_API_KEY is not set: no email can be sent")
if (!process.env.RESEND_FROM) console.warn("[email] RESEND_FROM is not set: using onboarding@resend.dev (test sender)")
if (parsedAdminEmails.length === 0)
  console.warn("[email] RESERVATIONS_ADMIN_EMAILS is not set: admin notifications go to admin@example.com")

export function fromAddress(label = "Weya Privé") {
  return `${label} <${RESEND_FROM}>`;
}
