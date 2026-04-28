import { NextResponse } from "next/server";
import { getDb } from "../../_lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const role = url.searchParams.get("role");
  const db = await getDb();
  const filter = role ? { role } : {};
  const items = await db
    .collection("notifications")
    .find(filter, { projection: { _id: 0 } })
    .sort({ createdAt: -1 })
    .limit(50)
    .toArray();
  return NextResponse.json(items);
}

export async function PATCH(req: Request) {
  const url = new URL(req.url);
  const role = url.searchParams.get("role");
  const db = await getDb();
  const filter = role ? { role, read: false } : { read: false };
  await db.collection("notifications").updateMany(filter, { $set: { read: true } });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  const url = new URL(req.url);
  const role = url.searchParams.get("role");
  const db = await getDb();
  const filter = role ? { role } : {};
  await db.collection("notifications").deleteMany(filter);
  return NextResponse.json({ ok: true });
}
