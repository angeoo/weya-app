// utils/mongo-serialize.ts
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ObjectId, Decimal128, Long, Double, Binary, Timestamp } from "mongodb";

/**
 * Deeply converts Mongo/BSON values (ObjectId, Date, Decimal128, etc.)
 * into JSON-serializable primitives (string / number / boolean / null / arrays / POJOs).
 * Also strips functions, Symbols, and class instances.
 */
export function serializeForClient<T = unknown>(value: any, opts?: {
  /** Keep Date as ISO string (default: true). If false, returns a number (ms since epoch). */
  dateAsISO?: boolean;
}): T {
  const { dateAsISO = true } = opts ?? {};

  // Fast paths for primitives
  if (
    value === null ||
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) return value as T;

  // Dates
  if (value instanceof Date) {
    return (dateAsISO ? value.toISOString() : value.getTime()) as T;
  }

  // Mongo ObjectId
  if (isObjectId(value)) {
    return value.toString() as T;
  }

  // Mongo numeric types
  if (isDecimal128(value)) {
    return value.toString() as T; // preserve precision
  }
  if (isLong(value)) {
    return Number(value.toString()) as T; // may exceed JS safe int; adapt if needed
  }
  if (isDouble(value)) {
    return Number(value) as T;
  }

  // Binary / Buffer → base64 string
  if (isBinary(value)) {
    // encode as base64 to safely cross the wire
    const buf: any = (value as any).buffer;
    try {
      return (buf && typeof buf.toString === "function" ? buf.toString("base64") : "") as T;
    } catch {
      return "" as T;
    }
  }
  if (isTimestamp(value)) {
    // toString() gives "Timestamp(low, high)"; often you'd rather have milliseconds
    return Number(value.toNumber?.() ?? value.valueOf?.()) as T;
  }

  // Arrays
  if (Array.isArray(value)) {
    return value.map((v) => serializeForClient(v, { dateAsISO })) as T;
  }

  // Plain objects only (block class instances, Map/Set, etc.)
  if (isPlainObject(value)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (typeof v === "function" || typeof v === "symbol") continue; // drop unsupported
      out[k] = serializeForClient(v, { dateAsISO });
    }
    return out as T;
  }

  // Everything else → string (last resort) or null
  try {
    return String(value) as T;
  } catch {
    return null as T;
  }
}

// ---------- type guards ----------
function isPlainObject(obj: unknown): obj is Record<string, unknown> {
  if (obj === null || typeof obj !== "object") return false;
  const proto = Object.getPrototypeOf(obj);
  return proto === Object.prototype || proto === null;
}
function isObjectId(x: any): x is ObjectId {
  return x && typeof x === "object" && typeof x.toHexString === "function";
}
function isDecimal128(x: any): x is Decimal128 {
  return x && typeof x === "object" && x._bsontype === "Decimal128";
}
function isLong(x: any): x is Long {
  return x && typeof x === "object" && x._bsontype === "Long";
}
function isDouble(x: any): x is Double {
  return x && typeof x === "object" && x._bsontype === "Double";
}
function isBinary(x: any): x is Binary {
  return x && typeof x === "object" && x._bsontype === "Binary";
}
function isTimestamp(x: any): x is Timestamp {
  return x && typeof x === "object" && x._bsontype === "Timestamp";
}
