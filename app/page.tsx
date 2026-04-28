import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-white">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M11 2v7H4v6h7v7h2v-7h7V9h-7V2z" />
              </svg>
            </div>
            <span className="text-lg font-semibold text-slate-900">
              MediCare
            </span>
          </div>
          <nav className="flex items-center gap-1 text-sm">
            <Link
              href="/patient"
              className="rounded-md px-3 py-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              Patient
            </Link>
            <Link
              href="/Doctor"
              className="rounded-md px-3 py-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              Doctor
            </Link>
            <Link
              href="/Admin"
              className="rounded-md px-3 py-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              Admin
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700 ring-1 ring-inset ring-sky-200">
            Healthcare Appointments
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Schedule care with confidence
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Book appointments, track your schedule, and manage clinic
            operations — all in one clean, professional workspace.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          <RoleCard
            href="/patient"
            title="Patient"
            description="Book new appointments and view your upcoming visits."
            accent="sky"
          />
          <RoleCard
            href="/Doctor"
            title="Doctor"
            description="See your daily schedule and update appointment status."
            accent="emerald"
          />
          <RoleCard
            href="/Admin"
            title="Admin"
            description="Monitor every appointment across the clinic."
            accent="violet"
          />
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} MediCare. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

function RoleCard({
  href,
  title,
  description,
  accent,
}: {
  href: string;
  title: string;
  description: string;
  accent: "sky" | "emerald" | "violet";
}) {
  const accents = {
    sky: "bg-sky-50 text-sky-700 ring-sky-200",
    emerald: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    violet: "bg-violet-50 text-violet-700 ring-violet-200",
  } as const;

  return (
    <Link
      href={href}
      className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
    >
      <span
        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${accents[accent]}`}
      >
        Role
      </span>
      <h3 className="mt-3 text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-1.5 text-sm text-slate-600">{description}</p>
      <span className="mt-4 inline-flex items-center text-sm font-medium text-slate-900 group-hover:text-sky-700">
        Open dashboard
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="ml-1 h-4 w-4 transition group-hover:translate-x-0.5"
        >
          <path
            fillRule="evenodd"
            d="M7.21 14.77a.75.75 0 0 1 .02-1.06L11.168 10 7.23 6.29a.75.75 0 1 1 1.04-1.08l4.5 4.25a.75.75 0 0 1 0 1.08l-4.5 4.25a.75.75 0 0 1-1.06-.02z"
            clipRule="evenodd"
          />
        </svg>
      </span>
    </Link>
  );
}
