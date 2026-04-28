import { getDb } from "./mongodb";

export type NotificationRole = "patient" | "doctor" | "admin";

export type Notification = {
  id: string;
  role: NotificationRole;
  title: string;
  message: string;
  appointmentId?: string;
  read: boolean;
  createdAt: string;
};

export async function createNotification(
  input: Omit<Notification, "id" | "read" | "createdAt"> & {
    appointmentId?: string;
  },
) {
  const db = await getDb();
  const doc: Notification = {
    id: crypto.randomUUID(),
    read: false,
    createdAt: new Date().toISOString(),
    ...input,
  };
  await db.collection("notifications").insertOne(doc);
  return doc;
}

export async function notifyMany(
  notifications: Array<
    Omit<Notification, "id" | "read" | "createdAt"> & { appointmentId?: string }
  >,
) {
  await Promise.all(notifications.map(createNotification));
}
