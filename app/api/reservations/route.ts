import { NextResponse } from "next/server";
import { z } from "zod";
import { randomUUID } from "crypto";
import { getDb } from "@/lib/mongo";
import { sendAdminReservationEmail } from "@/lib/email";

const bodySchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  partySize: z.number().int().positive(),
  date: z.string(),       // yyyy-MM-dd
  timeSlot: z.string(),   // "19:00"
  notes: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const data = bodySchema.parse(json);

    const db = await getDb();
    const col = db.collection("reservations");

    const doc = {
      full_name: data.fullName,
      email: data.email,
      phone: data.phone ?? null,
      party_size: data.partySize,
      date: data.date,
      time_slot: data.timeSlot,
      notes: data.notes ?? null,
      status: "pending" as const,
      admin_token: randomUUID(),
      created_at: new Date(),
    };

    const { insertedId } = await col.insertOne(doc);

    const base = process.env.APP_BASE_URL!;
    const confirmUrl = `${base}/api/reservations/${insertedId}/confirm?token=${doc.admin_token}`;
    const declineUrl = `${base}/api/reservations/${insertedId}/decline?token=${doc.admin_token}`;

    await sendAdminReservationEmail(process.env.ADMIN_EMAIL!, {
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      date: data.date,
      timeSlot: data.timeSlot,
      partySize: data.partySize,
      notes: data.notes,
      confirmUrl,
      declineUrl,
    });

    return NextResponse.json({ ok: true, id: String(insertedId) });
  } catch (e: any) {
    console.error(e);
    return NextResponse.json({ error: e.message ?? "Bad request" }, { status: 400 });
  }
}
