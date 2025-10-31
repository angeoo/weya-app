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

export function fromAddress(label = "Weya Privé") {
  return `${label} <${RESEND_FROM}>`;
}

export function debugLog(label: string, payload?: unknown) {
  try {
    // Keep logs compact but informative
    console.log(`[email] ${label}`, payload ?? "");
  } catch {
    // no-op in case of circular structures
    console.log(`[email] ${label}`);
  }
}
