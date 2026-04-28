export type Status = "scheduled" | "confirmed" | "completed" | "cancelled";

export type Appointment = {
  id: string;
  doctor: string;
  specialty: string;
  date: string;
  time: string;
  reason: string;
  status: Status;
  createdAt?: string;
};

export async function fetchAppointments(): Promise<Appointment[]> {
  const res = await fetch("/api/appointments", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load appointments");
  return res.json();
}

export async function createAppointment(input: {
  doctor: string;
  specialty: string;
  date: string;
  time: string;
  reason: string;
}): Promise<Appointment> {
  const res = await fetch("/api/appointments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error ?? "Failed to book appointment");
  return data;
}

export async function updateAppointmentStatus(
  id: string,
  status: Status,
): Promise<void> {
  const res = await fetch(`/api/appointments/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error("Failed to update status");
}

export async function deleteAppointment(id: string): Promise<void> {
  const res = await fetch(`/api/appointments/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete appointment");
}
