import "server-only"
import { createHash, randomBytes } from "crypto"
import { getDb } from "@/lib/mongo"

/** Unguessable token for the admin confirm/cancel links (256 bits). */
export const generateToken = () => randomBytes(32).toString("base64url")

/** Only the hash of admin tokens is stored, so a database leak does not expose working links. */
export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex")

/** Client IP from proxy headers (Vercel sets x-forwarded-for). */
export function getClientIp(headers: Headers) {
  const forwarded = headers.get("x-forwarded-for")
  return forwarded?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown"
}

/** IPs and emails are hashed before being used as rate-limit keys (no raw personal data stored). */
const anonymize = (value: string) =>
  createHash("sha256")
    .update(`${process.env.RATE_LIMIT_SALT ?? "weya"}:${value.toLowerCase()}`)
    .digest("hex")
    .slice(0, 32)

interface RateLimitDoc {
  _id: string
  count: number
  expiresAt: Date
}

let ttlIndexReady = false

/**
 * Fixed-window rate limiter backed by MongoDB, so it holds across serverless instances.
 * Returns true when the call is allowed.
 */
export async function rateLimit(scope: string, identifier: string, limit: number, windowSeconds: number) {
  const db = await getDb()
  const col = db.collection<RateLimitDoc>("rate_limits")
  if (!ttlIndexReady) {
    await col.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 })
    ttlIndexReady = true
  }

  const windowIndex = Math.floor(Date.now() / (windowSeconds * 1000))
  const doc = await col.findOneAndUpdate(
    { _id: `${scope}:${anonymize(identifier)}:${windowIndex}` },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date((windowIndex + 1) * windowSeconds * 1000) } },
    { upsert: true, returnDocument: "after" },
  )
  return (doc?.count ?? 1) <= limit
}

/** Rejects cross-site form posts: the Origin header, when present, must match the request host. */
export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin")
  if (!origin) return true
  try {
    const host =
      request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? new URL(request.url).host
    return new URL(origin).host === host
  } catch {
    return false
  }
}
