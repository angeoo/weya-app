import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongo";
import { sendClientDeclinedEmail } from "@/lib/email";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");
  if (!token) return NextResponse.json({ error: "Missing token" }, { status: 400 });

  const db = await getDb();
  const col = db.collection("reservations");

  const result = await col.findOneAndUpdate(
    { _id: new ObjectId(params.id), admin_token: token, status: { $ne: "declined" } },
    { $set: { status: "declined" } },
    { returnDocument: "after" }
  );

  let doc = null;
  if (result) doc = result.value;
  if (!doc) return NextResponse.json({ error: "Invalid link or already processed" }, { status: 400 });

  await sendClientDeclinedEmail(doc.email as string, doc.date as string, doc.time_slot as string);
  return NextResponse.redirect(`${process.env.APP_BASE_URL}/?declined=1`);
}
