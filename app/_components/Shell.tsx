import Link from "next/link";
import { NotificationsBell } from "./NotificationsBell";

type Role = "patient" | "doctor" | "admin";

export function Shell({
  children,
  active,
}: {
  children: React.ReactNode;
  active: Role;
}) {
  return (
    <div className="flex min-h-full flex-1 bg-slate-50">
      <Sidebar active={active} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar role={active} />
        <main className="flex-1 px-6 py-8 lg:px-10">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

function Sidebar({ active }: { active: Role }) {
  const items = [
    {
      key: "patient" as const,
      href: "/patient",
      label: "Patient",
      icon: <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 8a7 7 0 1114 0H3z" />,
    },
    {
      key: "doctor" as const,
      href: "/Doctor",
      label: "Doctor",
      icon: (
        <path d="M10 2a4 4 0 00-4 4v2a4 4 0 008 0V6a4 4 0 00-4-4zM4 14a4 4 0 014-4h4a4 4 0 014 4v3H4v-3z" />
      ),
    },
    {
      key: "admin" as const,
      href: "/Admin",
      label: "Admin",
      icon: <path d="M10 2l7 4v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-4z" />,
    },
  ];

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
      <Link
        href="/"
        className="flex items-center gap-2 border-b border-slate-200 px-6 py-4"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-sky-600 text-white shadow-sm">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
          >
            <path d="M11 2v7H4v6h7v7h2v-7h7V9h-7V2z" />
          </svg>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">MediCare</p>
          <p className="text-xs text-slate-500">Appointments</p>
        </div>
      </Link>

      <nav className="flex-1 px-3 py-4">
        <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Workspaces
        </p>
        <ul className="space-y-1">
          {items.map((it) => (
            <li key={it.key}>
              <Link
                href={it.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active === it.key
                    ? "bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-200"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  {it.icon}
                </svg>
                {it.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-slate-200 p-4 space-y-3">
        <div className="rounded-lg bg-gradient-to-br from-sky-500 to-sky-600 p-4 text-white">
          <p className="text-xs font-semibold uppercase tracking-wide opacity-90">
            Need help?
          </p>
          <p className="mt-1 text-sm leading-snug">
            Contact support for booking issues or schedule conflicts.
          </p>
        </div>
        <Link
          href="/login"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-rose-50 hover:text-rose-700"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4"
          >
            <path
              fillRule="evenodd"
              d="M3 4.75A1.75 1.75 0 014.75 3h6.5a.75.75 0 010 1.5h-6.5a.25.25 0 00-.25.25v10.5c0 .138.112.25.25.25h6.5a.75.75 0 010 1.5h-6.5A1.75 1.75 0 013 15.25V4.75zm11.97 2.22a.75.75 0 011.06 0l2.5 2.5a.75.75 0 010 1.06l-2.5 2.5a.75.75 0 11-1.06-1.06l1.22-1.22H8.75a.75.75 0 010-1.5h7.44l-1.22-1.22a.75.75 0 010-1.06z"
              clipRule="evenodd"
            />
          </svg>
          Log out
        </Link>
      </div>
    </aside>
  );
}

function Topbar({ role }: { role: Role }) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/80 px-6 py-3 backdrop-blur lg:px-10">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link href="/" className="text-slate-400 hover:text-slate-700">
          MediCare
        </Link>
        <span className="text-slate-300">/</span>
        <span className="font-medium capitalize text-slate-700">{role}</span>
      </div>
      <div className="flex items-center gap-3">
        <NotificationsBell role={role} />
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2 py-1 shadow-sm">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-indigo-500 text-xs font-semibold text-white">
            M
          </div>
          <span className="hidden pr-2 text-sm font-medium text-slate-700 sm:inline">
            MediCare User
          </span>
        </div>
        <Link
          href="/login"
          aria-label="Log out"
          title="Log out"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4"
          >
            <path
              fillRule="evenodd"
              d="M3 4.75A1.75 1.75 0 014.75 3h6.5a.75.75 0 010 1.5h-6.5a.25.25 0 00-.25.25v10.5c0 .138.112.25.25.25h6.5a.75.75 0 010 1.5h-6.5A1.75 1.75 0 013 15.25V4.75zm11.97 2.22a.75.75 0 011.06 0l2.5 2.5a.75.75 0 010 1.06l-2.5 2.5a.75.75 0 11-1.06-1.06l1.22-1.22H8.75a.75.75 0 010-1.5h7.44l-1.22-1.22a.75.75 0 010-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </Link>
      </div>
    </header>
  );
}

export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h1>
        <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
      </div>
      {actions}
    </div>
  );
}
