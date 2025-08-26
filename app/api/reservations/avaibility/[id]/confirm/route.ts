// app/api/reservations/[id]/confirm/route.ts
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongo";
import { sendClientConfirmationEmail } from "@/lib/email";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");
  if (!token) return NextResponse.json({ error: "Missing token" }, { status: 400 });

  const db = await getDb();
  const col = db.collection("reservations");

  const result = await col.findOneAndUpdate(
    { _id: new ObjectId(params.id), admin_token: token, status: { $ne: "confirmed" } },
    { $set: { status: "confirmed" } },
    { returnDocument: "after" }
  );

  const doc = result.value;
  if (!doc) {
    return NextResponse.json({ error: "Invalid link or already processed" }, { status: 400 });
  }

  await sendClientConfirmationEmail(doc.email as string, doc.date as string, doc.time_slot as string);

  const base = process.env.APP_BASE_URL!;
  return NextResponse.redirect(`${base}/?validated=1`);
}
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongo";
import { sendClientConfirmationEmail } from "@/lib/email";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");
  if (!token) return NextResponse.json({ error: "Missing token" }, { status: 400 });

  const db = await getDb();
  const col = db.collection("reservations");

  const result = await col.findOneAndUpdate(
    { _id: new ObjectId(params.id), admin_token: token, status: { $ne: "confirmed" } },
    { $set: { status: "confirmed" } },
    { returnDocument: "after" }
  );

  const doc = result.value;
  if (!doc) return NextResponse.json({ error: "Invalid link or already processed" }, { status: 400 });

  await sendClientConfirmationEmail(doc.email as string, doc.date as string, doc.time_slot as string);
  return NextResponse.redirect(`${process.env.APP_BASE_URL}/?validated=1`);
}
