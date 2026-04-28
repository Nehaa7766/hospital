"use client";

import { useEffect, useState } from "react";
import { Shell, PageHeader } from "../_components/Shell";
import {
  type Appointment,
  type Status,
  fetchAppointments,
  updateAppointmentStatus,
} from "../_lib/api";

const STATUSES: Status[] = ["scheduled", "confirmed", "completed", "cancelled"];

const STATUS_BADGE: Record<Status, string> = {
  scheduled: "bg-slate-100 text-slate-700 ring-slate-200",
  confirmed: "bg-sky-50 text-sky-700 ring-sky-200",
  completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  cancelled: "bg-rose-50 text-rose-700 ring-rose-200",
};

const STATUS_DOT: Record<Status, string> = {
  scheduled: "bg-slate-400",
  confirmed: "bg-sky-500",
  completed: "bg-emerald-500",
  cancelled: "bg-rose-500",
};

function groupByDate(items: Appointment[]) {
  const groups = new Map<string, Appointment[]>();
  for (const a of items) {
    const list = groups.get(a.date) ?? [];
    list.push(a);
    groups.set(a.date, list);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, list]) => ({
      date,
      items: list.sort((x, y) => x.time.localeCompare(y.time)),
    }));
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctorFilter, setDoctorFilter] = useState<string>("all");

  useEffect(() => {
    fetchAppointments().then(setAppointments).catch(() => {});
  }, []);

  async function updateStatus(id: string, status: Status) {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a)),
    );
    try {
      await updateAppointmentStatus(id, status);
    } catch {
      const fresh = await fetchAppointments().catch(() => null);
      if (fresh) setAppointments(fresh);
    }
  }

  const doctors = [...new Set(appointments.map((a) => a.doctor))].sort();
  const visible =
    doctorFilter === "all"
      ? appointments
      : appointments.filter((a) => a.doctor === doctorFilter);

  const counts = STATUSES.reduce<Record<Status, number>>(
    (acc, s) => {
      acc[s] = visible.filter((a) => (a.status ?? "scheduled") === s).length;
      return acc;
    },
    { scheduled: 0, confirmed: 0, completed: 0, cancelled: 0 },
  );

  const groups = groupByDate(visible);

  return (
    <Shell active="doctor">
      <PageHeader
        title="Doctor Dashboard"
        subtitle="Review your schedule and update appointment status"
        actions={
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-slate-700">Doctor</label>
            <select
              value={doctorFilter}
              onChange={(e) => setDoctorFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
            >
              <option value="all">All doctors</option>
              {doctors.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        }
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {STATUSES.map((s) => (
          <StatCard key={s} label={capitalize(s)} value={counts[s]} status={s} />
        ))}
      </div>

      {groups.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white p-16 text-center">
          <h3 className="text-sm font-semibold text-slate-900">
            Your schedule is clear
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            New appointments booked by patients will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {groups.map((g) => (
            <section key={g.date}>
              <div className="mb-3 flex items-baseline gap-2">
                <h2 className="text-sm font-semibold text-slate-900">
                  {new Date(`${g.date}T00:00`).toLocaleDateString(undefined, {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })}
                </h2>
                <span className="text-xs text-slate-500">
                  {new Date(`${g.date}T00:00`).getFullYear()} ·{" "}
                  {g.items.length} appointment
                  {g.items.length === 1 ? "" : "s"}
                </span>
              </div>
              <ul className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                {g.items.map((a, i) => (
                  <ScheduleRow
                    key={a.id}
                    appointment={a}
                    isFirst={i === 0}
                    onStatusChange={(s) => updateStatus(a.id, s)}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </Shell>
  );
}

function StatCard({
  label,
  value,
  status,
}: {
  label: string;
  value: number;
  status: Status;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${STATUS_DOT[status]}`} />
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {label}
        </p>
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
        {value}
      </p>
    </div>
  );
}

function ScheduleRow({
  appointment,
  isFirst,
  onStatusChange,
}: {
  appointment: Appointment;
  isFirst: boolean;
  onStatusChange: (s: Status) => void;
}) {
  const status = appointment.status ?? "scheduled";

  return (
    <li
      className={`flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between ${
        isFirst ? "" : "border-t border-slate-200"
      }`}
    >
      <div className="flex flex-1 items-start gap-4">
        <div className="flex w-16 shrink-0 flex-col">
          <span className="text-base font-semibold tabular-nums text-slate-900">
            {appointment.time}
          </span>
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-slate-900">
              {appointment.doctor}
            </span>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
              {appointment.specialty}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${STATUS_BADGE[status]}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[status]}`} />
              {capitalize(status)}
            </span>
          </div>
          {appointment.reason && (
            <p className="mt-1 text-sm text-slate-500">{appointment.reason}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-xs font-medium text-slate-500">Status</label>
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value as Status)}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-sm text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {capitalize(s)}
            </option>
          ))}
        </select>
      </div>
    </li>
  );
}
