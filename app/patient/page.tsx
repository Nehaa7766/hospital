"use client";

import { useEffect, useState } from "react";
import { Shell, PageHeader } from "../_components/Shell";
import {
  type Appointment,
  fetchAppointments,
  createAppointment,
  deleteAppointment,
} from "../_lib/api";

const DOCTORS = [
  { name: "Dr. Sarah Chen", specialty: "General Physician" },
  { name: "Dr. Raj Patel", specialty: "Cardiologist" },
  { name: "Dr. Emily Wong", specialty: "Dermatologist" },
  { name: "Dr. Marcus Lee", specialty: "Pediatrician" },
];

const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "12:00", "12:30",
  "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00", "17:30",
];

function formatSlotLabel(slot: string) {
  const [h, m] = slot.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = ((h + 11) % 12) + 1;
  return `${hour12}:${m.toString().padStart(2, "0")} ${period}`;
}

function formatDate(date: string, time: string) {
  return new Date(`${date}T${time}`).toLocaleString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function PatientDashboard() {
  const [tab, setTab] = useState<"upcoming" | "book">("upcoming");
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [toast, setToast] = useState<string>("");

  async function refresh() {
    try {
      const items = await fetchAppointments();
      setAppointments(items);
    } catch {
      setToast("Failed to load appointments");
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const now = new Date();
  const upcoming = appointments
    .filter((a) => new Date(`${a.date}T${a.time}`) >= now)
    .sort(
      (a, b) =>
        new Date(`${a.date}T${a.time}`).getTime() -
        new Date(`${b.date}T${b.time}`).getTime(),
    );

  async function addAppointment(input: {
    doctor: string;
    specialty: string;
    date: string;
    time: string;
    reason: string;
  }) {
    try {
      const created = await createAppointment(input);
      setAppointments((prev) => [...prev, created]);
      setTab("upcoming");
      setToast("Appointment booked successfully");
    } catch (err) {
      setToast(err instanceof Error ? err.message : "Booking failed");
    }
  }

  async function cancelAppointment(id: string) {
    try {
      await deleteAppointment(id);
      setAppointments((prev) => prev.filter((a) => a.id !== id));
      setToast("Appointment cancelled");
    } catch {
      setToast("Failed to cancel appointment");
    }
  }

  return (
    <Shell active="patient">
      <PageHeader
        title="Patient Dashboard"
        subtitle="Book new visits and manage your upcoming appointments"
        actions={
          <button
            onClick={() => setTab("book")}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4"
            >
              <path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" />
            </svg>
            New Appointment
          </button>
        }
      />

      <div className="mb-6 inline-flex rounded-lg border border-slate-200 bg-white p-1 shadow-sm">
        <TabButton active={tab === "upcoming"} onClick={() => setTab("upcoming")}>
          Upcoming
          <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
            {upcoming.length}
          </span>
        </TabButton>
        <TabButton active={tab === "book"} onClick={() => setTab("book")}>
          Book Appointment
        </TabButton>
      </div>

      {tab === "upcoming" ? (
        <UpcomingList items={upcoming} onCancel={cancelAppointment} />
      ) : (
        <BookForm onSubmit={addAppointment} appointments={appointments} />
      )}

      {toast && (
        <div className="pointer-events-none fixed bottom-6 left-1/2 -translate-x-1/2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-lg">
          {toast}
        </div>
      )}
    </Shell>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center rounded-md px-4 py-1.5 text-sm font-medium transition ${
        active
          ? "bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-200"
          : "text-slate-600 hover:text-slate-900"
      }`}
    >
      {children}
    </button>
  );
}

function UpcomingList({
  items,
  onCancel,
}: {
  items: Appointment[];
  onCancel: (id: string) => void;
}) {
  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-16 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sky-50 ring-1 ring-sky-100">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-6 w-6 text-sky-600"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
            />
          </svg>
        </div>
        <h3 className="mt-3 text-sm font-semibold text-slate-900">
          No upcoming appointments
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Book your first appointment to get started.
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {items.map((a) => (
        <li
          key={a.id}
          className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md"
        >
          <div className="flex flex-1 items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-sky-600 text-white shadow-sm">
              <span className="text-sm font-semibold">
                {a.doctor.split(" ").slice(-1)[0].charAt(0)}
              </span>
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold text-slate-900">{a.doctor}</h3>
                <span className="rounded-full bg-sky-50 px-2 py-0.5 text-xs font-medium text-sky-700 ring-1 ring-inset ring-sky-200">
                  {a.specialty}
                </span>
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4 text-slate-400"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2zM3.5 8.5v6.75c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25V8.5h-13z"
                    clipRule="evenodd"
                  />
                </svg>
                {formatDate(a.date, a.time)}
              </p>
              {a.reason && (
                <p className="mt-2 text-sm text-slate-500">
                  <span className="font-medium text-slate-600">Reason:</span>{" "}
                  {a.reason}
                </p>
              )}
            </div>
          </div>
          <button
            onClick={() => onCancel(a.id)}
            className="rounded-md border border-slate-200 px-3 py-1.5 text-sm font-medium text-rose-600 transition hover:border-rose-200 hover:bg-rose-50"
          >
            Cancel
          </button>
        </li>
      ))}
    </ul>
  );
}

function BookForm({
  onSubmit,
  appointments,
}: {
  onSubmit: (input: {
    doctor: string;
    specialty: string;
    date: string;
    time: string;
    reason: string;
  }) => void;
  appointments: Appointment[];
}) {
  const today = new Date().toISOString().split("T")[0];
  const [doctorIdx, setDoctorIdx] = useState(0);
  const [date, setDate] = useState(today);
  const [time, setTime] = useState<string>("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const doc = DOCTORS[doctorIdx];

  const takenSlots = new Set(
    appointments
      .filter(
        (a) =>
          a.doctor === doc.name &&
          a.date === date &&
          (a.status ?? "scheduled") !== "cancelled",
      )
      .map((a) => a.time),
  );

  const now = new Date();
  const isToday = date === today;

  function isPast(slot: string) {
    if (!isToday) return false;
    const [h, m] = slot.split(":").map(Number);
    const slotDate = new Date();
    slotDate.setHours(h, m, 0, 0);
    return slotDate <= now;
  }

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!time) {
      setError("Please select a time slot.");
      return;
    }
    if (takenSlots.has(time) || isPast(time)) {
      setError("That slot is no longer available.");
      return;
    }
    onSubmit({
      doctor: doc.name,
      specialty: doc.specialty,
      date,
      time,
      reason: reason.trim(),
    });
    setReason("");
    setTime("");
    setError("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          New appointment
        </h2>
        <p className="text-sm text-slate-500">
          Choose a doctor and pick a time that works for you.
        </p>
      </div>

      <Field label="Doctor">
        <select
          value={doctorIdx}
          onChange={(e) => setDoctorIdx(Number(e.target.value))}
          className={inputClass}
        >
          {DOCTORS.map((d, i) => (
            <option key={d.name} value={i}>
              {d.name} — {d.specialty}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Date">
        <input
          type="date"
          value={date}
          min={today}
          onChange={(e) => {
            setDate(e.target.value);
            setTime("");
          }}
          className={inputClass}
          required
        />
      </Field>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-700">
            Available time slots
          </span>
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <LegendDot className="bg-white ring-1 ring-slate-300" /> Available
            <LegendDot className="bg-sky-600" /> Selected
            <LegendDot className="bg-slate-200" /> Booked
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
          {TIME_SLOTS.map((slot) => {
            const taken = takenSlots.has(slot);
            const past = isPast(slot);
            const disabled = taken || past;
            const selected = time === slot;
            return (
              <button
                key={slot}
                type="button"
                disabled={disabled}
                onClick={() => setTime(slot)}
                className={`rounded-lg border px-2 py-2 text-sm font-medium tabular-nums transition ${
                  selected
                    ? "border-sky-600 bg-sky-600 text-white shadow-sm"
                    : disabled
                    ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400 line-through"
                    : "border-slate-300 bg-white text-slate-700 hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700"
                }`}
                title={taken ? "Already booked" : past ? "Time has passed" : ""}
              >
                {formatSlotLabel(slot)}
              </button>
            );
          })}
        </div>
        {time && (
          <p className="mt-2 text-xs text-slate-500">
            Selected:{" "}
            <span className="font-medium text-slate-700">
              {formatSlotLabel(time)}
            </span>{" "}
            with {doc.name}
          </p>
        )}
      </div>

      <Field label="Reason for visit (optional)">
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          rows={3}
          placeholder="Briefly describe your symptoms or reason"
          className={inputClass}
        />
      </Field>

      {error && (
        <div className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-700 ring-1 ring-inset ring-rose-200">
          {error}
        </div>
      )}

      <button
        type="submit"
        className="w-full rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
      >
        Confirm Appointment
      </button>
    </form>
  );
}

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200";

function LegendDot({ className }: { className: string }) {
  return (
    <span
      className={`inline-block h-2.5 w-2.5 rounded-full ${className}`}
    />
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </span>
      {children}
    </label>
  );
}
