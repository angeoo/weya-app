export interface Reservation {
  _id?: string
  created_at: Date
  updated_at: Date

  // User Reference
  user_id: string
  user_email: string
  // Contact details as submitted with this request (never copied onto another user's profile)
  name: string
  email: string
  phone?: string

  // Event Details
  event_date: string
  /**
   * Legacy fields kept for compatibility with existing indexes.
   * `date` mirrors `event_date`, `time_slot` defaults to "all-day".
   */
  date?: string
  time_slot?: string | null
  location: string
  guests: number
  /** Human-readable label, built server-side from the offer catalogue. */
  formula: string
  formula_slug?: string
  with_option?: boolean
  message?: string

  // Reservation Management
  status: "pending" | "confirmed" | "cancelled" | "completed"
  admin_notes?: string
  /** SHA-256 of the admin link token. */
  admin_token_hash?: string
  /** Legacy plain token (reservations created before token hashing). */
  confirmation_token?: string

  /** Outcome of each transactional email ("sent" | "failed"), written after each send. */
  email_status?: Partial<Record<"pending" | "admin" | "confirmation" | "cancellation", "sent" | "failed">>

  // Pricing (computed server-side)
  total_price: number
  currency: "EUR"

  // Metadata
  language: "fr" | "en"
  source: "website" | "phone" | "email"

  // Admin Actions
  confirmed_at?: Date
  confirmed_by?: string
  cancelled_at?: Date
  cancelled_by?: string
  cancellation_reason?: string
}

/** Raw booking-form payload. Untrusted: always validated server-side (see createReservation). */
export type CreateReservationData = {
  name: string
  email: string
  phone?: string
  event_date: string // YYYY-MM-DD
  location: string
  guests: number
  /** Offer slug (see lib/offers.ts). */
  formula: string
  withOption?: boolean
  message?: string
  language: "fr" | "en"
  /** Honeypot: hidden field that humans leave empty. */
  website?: string
}

export type CreateReservationResult = {
  success: boolean
  message: string
}

export type AdminAction = "confirm" | "cancel"
