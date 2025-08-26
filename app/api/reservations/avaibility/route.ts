import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongo";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get("date");
  if (!date) return NextResponse.json({ error: "Missing date" }, { status: 400 });

  const db = await getDb();
  const col = db.collection("reservations");
  // Only confirmed block booking; include "pending" as policy if desired
  const docs = await col.find({ date, status: "confirmed" }, { projection: { time_slot: 1 } }).toArray();
  const blocked = docs.map(d => d.time_slot as string);

  return NextResponse.json({ date, blocked });
}
