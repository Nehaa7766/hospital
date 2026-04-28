import { NextResponse } from "next/server";
import { getDb } from "../../../_lib/mongodb";
import { createNotification } from "../../../_lib/notifications";

export const dynamic = "force-dynamic";

const VALID_STATUSES = ["scheduled", "confirmed", "completed", "cancelled"];

export async function PATCH(
  req: Request,
  ctx: { params: Promise<{ id: string }> },
) {
  const { id } = await ctx.params;
  const body = await req.json();
  const { status } = body ?? {};

  if (!VALID_STATUSES.includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const db = await getDb();
  const collection = db.collection("appointments");
  const appt = await collection.findOne({ id });
  if (!appt) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await collection.updateOne({ id }, { $set: { status } });

  await createNotification({
    role: "patient",
    title: `Appointment ${status}`,
    message: `Your appointment with ${appt.doctor} on ${appt.date} at ${appt.time} is now ${status}.`,
    appointmentId: id,
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE(
  _req: Request,
  ctx: { params: Promise<{ id: string }> },
) {
  const { id } = await ctx.params;
  const db = await getDb();
  const collection = db.collection("appointments");
  const appt = await collection.findOne({ id });
  if (!appt) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  await collection.deleteOne({ id });

  await createNotification({
    role: "doctor",
    title: "Appointment cancelled",
    message: `Patient cancelled the appointment with ${appt.doctor} on ${appt.date} at ${appt.time}.`,
    appointmentId: id,
  });

  return NextResponse.json({ ok: true });
}
