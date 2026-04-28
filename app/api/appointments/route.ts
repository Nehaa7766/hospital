import { NextResponse } from "next/server";
import { getDb } from "../../_lib/mongodb";
import { notifyMany } from "../../_lib/notifications";

export const dynamic = "force-dynamic";

type Appointment = {
  id: string;
  doctor: string;
  specialty: string;
  date: string;
  time: string;
  reason: string;
  status: "scheduled" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
};

export async function GET() {
  const db = await getDb();
  const items = await db
    .collection<Appointment>("appointments")
    .find({}, { projection: { _id: 0 } })
    .toArray();
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const body = await req.json();
  const { doctor, specialty, date, time, reason } = body ?? {};

  if (!doctor || !specialty || !date || !time) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 },
    );
  }

  const db = await getDb();
  const collection = db.collection<Appointment>("appointments");

  const conflict = await collection.findOne({
    doctor,
    date,
    time,
    status: { $ne: "cancelled" },
  });
  if (conflict) {
    return NextResponse.json(
      { error: "That slot is already booked" },
      { status: 409 },
    );
  }

  const doc: Appointment = {
    id: crypto.randomUUID(),
    doctor,
    specialty,
    date,
    time,
    reason: (reason ?? "").trim(),
    status: "scheduled",
    createdAt: new Date().toISOString(),
  };
  await collection.insertOne(doc);

  const slotLabel = `${doc.date} at ${doc.time}`;
  await notifyMany([
    {
      role: "doctor",
      title: "New appointment booked",
      message: `${doc.doctor} has a new appointment on ${slotLabel}.`,
      appointmentId: doc.id,
    },
    {
      role: "admin",
      title: "Appointment created",
      message: `${doc.doctor} (${doc.specialty}) — ${slotLabel}.`,
      appointmentId: doc.id,
    },
  ]);

  return NextResponse.json(doc, { status: 201 });
}
