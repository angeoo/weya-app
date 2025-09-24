// Centralized configuration helpers

export const RESEND_FROM = process.env.RESEND_FROM || "onboarding@resend.dev";
export const ADMIN_EMAIL =
  process.env.RESERVATIONS_ADMIN_EMAIL || process.env.ADMIN_EMAIL || "admin@example.com";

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

