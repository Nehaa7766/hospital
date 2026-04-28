"use client";

import { useEffect, useMemo, useState } from "react";
import { Shell, PageHeader } from "../_components/Shell";
import {
  type Appointment,
  type Status,
  fetchAppointments,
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

function formatWhen(date: string, time: string) {
  return new Date(`${date}T${time}`).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [statusFilter, setStatusFilter] = useState<Status | "all">("all");
  const [doctorFilter, setDoctorFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<"when" | "doctor" | "status">("when");

  useEffect(() => {
    fetchAppointments().then(setAppointments).catch(() => {});
  }, []);

  const doctors = useMemo(
    () => [...new Set(appointments.map((a) => a.doctor))].sort(),
    [appointments],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return appointments
      .filter((a) => {
        const status = a.status ?? "scheduled";
        if (statusFilter !== "all" && status !== statusFilter) return false;
        if (doctorFilter !== "all" && a.doctor !== doctorFilter) return false;
        if (q) {
          const blob = `${a.doctor} ${a.specialty} ${a.reason}`.toLowerCase();
          if (!blob.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortKey === "doctor") return a.doctor.localeCompare(b.doctor);
        if (sortKey === "status")
          return (a.status ?? "scheduled").localeCompare(
            b.status ?? "scheduled",
          );
        return (
          new Date(`${a.date}T${a.time}`).getTime() -
          new Date(`${b.date}T${b.time}`).getTime()
        );
      });
  }, [appointments, statusFilter, doctorFilter, search, sortKey]);

  const counts = useMemo(() => {
    const acc: Record<Status, number> = {
      scheduled: 0,
      confirmed: 0,
      completed: 0,
      cancelled: 0,
    };
    for (const a of appointments) acc[a.status ?? "scheduled"]++;
    return acc;
  }, [appointments]);

  return (
    <Shell active="admin">
      <PageHeader
        title="Admin Dashboard"
        subtitle="All appointments across the clinic"
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <SummaryCard
          label="Total"
          value={appointments.length}
          accent="slate"
          icon={
            <path d="M3.75 3A1.75 1.75 0 002 4.75v10.5C2 16.216 2.784 17 3.75 17h12.5A1.75 1.75 0 0018 15.25V4.75A1.75 1.75 0 0016.25 3H3.75zM5 6.5h10v1.5H5V6.5zm0 3h10V11H5V9.5zm0 3h6V14H5v-1.5z" />
          }
        />
        <SummaryCard
          label="Scheduled"
          value={counts.scheduled}
          accent="scheduled"
        />
        <SummaryCard
          label="Confirmed"
          value={counts.confirmed}
          accent="confirmed"
        />
        <SummaryCard
          label="Completed"
          value={counts.completed}
          accent="completed"
        />
        <SummaryCard
          label="Cancelled"
          value={counts.cancelled}
          accent="cancelled"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="relative min-w-[240px] flex-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          >
            <path
              fillRule="evenodd"
              d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
              clipRule="evenodd"
            />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search doctor, specialty, reason…"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
          />
        </div>
        <Select
          value={doctorFilter}
          onChange={setDoctorFilter}
          options={[
            { value: "all", label: "All doctors" },
            ...doctors.map((d) => ({ value: d, label: d })),
          ]}
        />
        <Select
          value={statusFilter}
          onChange={(v) => setStatusFilter(v as Status | "all")}
          options={[
            { value: "all", label: "All statuses" },
            ...STATUSES.map((s) => ({ value: s, label: capitalize(s) })),
          ]}
        />
        <Select
          value={sortKey}
          onChange={(v) => setSortKey(v as "when" | "doctor" | "status")}
          options={[
            { value: "when", label: "Sort by date" },
            { value: "doctor", label: "Sort by doctor" },
            { value: "status", label: "Sort by status" },
          ]}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-16 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-6 w-6 text-slate-400"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
          </div>
          <h3 className="mt-3 text-sm font-semibold text-slate-900">
            No matching appointments
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Try adjusting the filters to see more results.
          </p>
        </div>
      ) : (
        <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-3">When</th>
                  <th className="px-5 py-3">Doctor</th>
                  <th className="px-5 py-3">Specialty</th>
                  <th className="px-5 py-3">Reason</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((a, i) => {
                  const status = a.status ?? "scheduled";
                  return (
                    <tr
                      key={a.id}
                      className={`${
                        i === 0 ? "" : "border-t border-slate-100"
                      } transition hover:bg-slate-50`}
                    >
                      <td className="whitespace-nowrap px-5 py-3 text-slate-700">
                        {formatWhen(a.date, a.time)}
                      </td>
                      <td className="px-5 py-3 font-medium text-slate-900">
                        {a.doctor}
                      </td>
                      <td className="px-5 py-3 text-slate-600">
                        {a.specialty}
                      </td>
                      <td className="max-w-xs truncate px-5 py-3 text-slate-500">
                        {a.reason || "—"}
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${STATUS_BADGE[status]}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[status]}`}
                          />
                          {capitalize(status)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="border-t border-slate-200 bg-slate-50 px-5 py-2.5 text-xs text-slate-500">
            Showing {filtered.length} of {appointments.length} appointment
            {appointments.length === 1 ? "" : "s"}
          </div>
        </div>
      )}
    </Shell>
  );
}

function SummaryCard({
  label,
  value,
  accent,
  icon,
}: {
  label: string;
  value: number;
  accent: Status | "slate";
  icon?: React.ReactNode;
}) {
  const tone =
    accent === "slate"
      ? { ring: "ring-slate-200", bg: "bg-slate-100", text: "text-slate-700" }
      : accent === "scheduled"
      ? { ring: "ring-slate-200", bg: "bg-slate-100", text: "text-slate-700" }
      : accent === "confirmed"
      ? { ring: "ring-sky-200", bg: "bg-sky-50", text: "text-sky-700" }
      : accent === "completed"
      ? { ring: "ring-emerald-200", bg: "bg-emerald-50", text: "text-emerald-700" }
      : { ring: "ring-rose-200", bg: "bg-rose-50", text: "text-rose-700" };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {label}
        </p>
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-lg ring-1 ring-inset ${tone.bg} ${tone.ring} ${tone.text}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4"
          >
            {icon ?? (
              <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12zm.75-9.5a.75.75 0 00-1.5 0v3.25H6a.75.75 0 000 1.5h4a.75.75 0 00.75-.75V6.5z" />
            )}
          </svg>
        </span>
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
        {value}
      </p>
    </div>
  );
}

function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

