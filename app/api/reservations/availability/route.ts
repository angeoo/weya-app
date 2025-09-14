import { NextResponse } from "next/server";
import {getDb} from "@/lib/mongo"; // or your getDb()

/**
 * GET /api/reservations/availability?date=YYYY-MM-DD
 * Response: { date: string, blocked: string[], dayAvailable: boolean }
 * - blocked: time slots already taken for that date (confirmed only; change policy as you wish)
 * - dayAvailable: true if there are no bookings for that date at all
 */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get("date");
  if (!date) {
    return NextResponse.json({ error: "Missing date (YYYY-MM-DD)" }, { status: 400 });
  }

  const db = await getDb();
  const col = db.collection("reservations");

  // Policy: only confirmed blocks take the slot
  const docs = await col.find(
    { date, status: "confirmed" },
    { projection: { time_slot: 1 } }
  ).toArray();

  const blocked = docs.map(d => d.time_slot as string);
  return NextResponse.json({
    date,
    blocked,
    dayAvailable: blocked.length === 0
  });
}
