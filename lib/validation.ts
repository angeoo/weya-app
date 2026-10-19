import { z } from "zod"

// Strips ASCII control characters (keeps \t, \n, \r) from free text
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g
const cleanText = (max: number, min = 0) =>
  z
    .string()
    .transform((s) => s.replace(CONTROL_CHARS, "").trim())
    .pipe(z.string().min(min).max(max))

const singleLine = (max: number, min = 0) =>
  z
    .string()
    .transform((s) => s.replace(CONTROL_CHARS, "").replace(/\s+/g, " ").trim())
    .pipe(z.string().min(min).max(max))

const DAY_MS = 24 * 60 * 60 * 1000

/** "YYYY-MM-DD", a real calendar date, from today (UTC, lenient for timezones) up to ~1 year ahead. */
const eventDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((s) => {
    const date = new Date(`${s}T00:00:00Z`)
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== s) return false
    const today = new Date(new Date().toISOString().slice(0, 10) + "T00:00:00Z")
    return date >= today && date.getTime() <= today.getTime() + 367 * DAY_MS
  })

export const reservationInputSchema = z.object({
  name: singleLine(100, 2),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254)
    .email(),
  phone: z
    .string()
    .trim()
    .max(25)
    .regex(/^[+0-9 ().-]{6,25}$/)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  event_date: eventDate,
  location: singleLine(300, 5),
  guests: z.number().int().min(1).max(300),
  formula: z.string().max(40),
  withOption: z.boolean().optional().default(false),
  message: cleanText(2000)
    .optional()
    .transform((s) => (s ? s : undefined)),
  language: z.enum(["fr", "en"]),
  website: z.string().max(200).optional(),
})

export type ReservationInput = z.infer<typeof reservationInputSchema>

/** Admin link tokens: base64url, 43 chars for new tokens, 24 hex chars for legacy ObjectId tokens. */
export const adminTokenSchema = z.string().regex(/^[A-Za-z0-9_-]{20,64}$/)

export const cancellationReasonSchema = cleanText(500)
