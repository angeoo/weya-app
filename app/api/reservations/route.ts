import { NextResponse } from "next/server";
import {getDb} from "@/lib/mongo";

/**
 * POST /api/reservations
 * Body: { fullName, email, phone?, partySize, date: "YYYY-MM-DD", timeSlot: "HH:mm", notes? }
 * Creates a "pending" reservation. Admin can later confirm/reject.
 */
export async function POST(req: Request) {
  const body = await req.json();
  const { fullName, email, phone, partySize, date, timeSlot, notes } = body || {};

  if (!fullName || !email || !partySize || !date || !timeSlot) {
    return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 400 });
  }

  const db = await getDb();
  const col = db.collection("reservations");

  // Ensure a unique index exists (date + time_slot)
  // This runs cheaply each time; MongoDB no-ops if index already exists.
  await col.createIndex({ date: 1, time_slot: 1 }, { unique: true });

  try {
    const insert = await col.insertOne({
      full_name: fullName,
      email,
      phone: phone || null,
      party_size: Number(partySize),
      date,                 // "YYYY-MM-DD"
      time_slot: timeSlot,  // "HH:mm"
      notes: notes || "",
      status: "pending",    // admin validates later
      created_at: new Date()
    });

    return NextResponse.json({ ok: true, id: insert.insertedId });
  } catch (err: any) {
    if (err?.code === 11000) {
      // duplicate key => slot already taken (race condition or user picked a blocked slot)
      return NextResponse.json({ ok: false, error: "Slot already booked" }, { status: 409 });
    }
    console.error(err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}

export async function GET() {
  const db = await getDb();
  const col = db.collection("reservations");

  return NextResponse.json(col);
}