export interface Reservation {
  _id?: string
  created_at: Date
  updated_at: Date

  // User Reference
  user_id: string
  user_email: string
  // Redundant user details for easy querying/emailing
  name: string
  email: string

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
  formula: string
  message?: string

  // Reservation Management
  status: "pending" | "confirmed" | "cancelled" | "completed"
  admin_notes?: string
  confirmation_token: string

  // Pricing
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

// types/reservations.ts
export type CreateReservationData = {
  name: string;
  email: string;
  phone?: string;
  event_date: string;         // ISO
  time_slot?: string;         // optional granularity
  location: string;
  guests: number;
  formula: string;
  message?: string;
  language: "fr" | "en";
};

export type CreateReservationResult = {
  success: boolean;
  reservation_id: string;     // stringified ObjectId
  message: string;
};


export interface AdminActionData {
  // Provide either reservation_id or confirmation_token
  reservation_id?: string
  confirmation_token?: string
  action: "confirm" | "cancel"
  admin_notes?: string
  cancellation_reason?: string
}
