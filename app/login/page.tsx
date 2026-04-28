"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;
    if (!email || !password) return;
    setSubmitting(true);
    try {
      window.localStorage.setItem(
        "medicare:user",
        JSON.stringify({ email, signedInAt: Date.now() }),
      );
    } catch {}
    router.push("/");
  }

  return (
    <div className="relative flex min-h-screen w-full overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-50">
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-sky-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-1/3 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-rose-100/40 blur-3xl" />

      {/* Left: brand panel */}
      <aside className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#c7d6f5] via-[#dbe5f7] to-[#e9f0fb] px-12 py-10 lg:flex">
        {/* soft shapes inside panel */}
        <div className="pointer-events-none absolute -left-16 top-20 h-72 w-72 rounded-full bg-white/40 blur-2xl" />
        <div className="pointer-events-none absolute right-10 top-40 h-40 w-40 rounded-full bg-sky-300/40 blur-2xl" />
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="grid"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path d="M32 0H0V32" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        <div className="relative z-10 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 text-white shadow-lg shadow-sky-500/30">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path d="M11 2v7H4v6h7v7h2v-7h7V9h-7V2z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            MediCare<span className="text-sky-600">.</span>
          </span>
        </div>

        <div className="relative z-10 mt-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-sky-700 shadow-sm ring-1 ring-sky-200/60 backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            Trusted Healthcare Platform
          </span>

          <h1 className="mt-5 text-5xl font-bold leading-[1.1] tracking-tight text-slate-900">
            Your health
            <br />
            in the{" "}
            <span className="relative inline-block">
              <span className="relative z-10">best</span>
              <span className="absolute inset-x-0 bottom-1 -z-0 h-3 rounded bg-yellow-300/70" />
            </span>
            <br />
            hands
          </h1>

          <p className="mt-5 max-w-sm text-base leading-relaxed text-slate-700">
            Book appointments with top specialists, manage your visits, and
            access carefully selected medical facilities — all in one place.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-3 rounded-full bg-white/80 px-4 py-2 shadow-sm ring-1 ring-white backdrop-blur">
              <div className="flex -space-x-2">
                <span className="h-7 w-7 rounded-full border-2 border-white bg-gradient-to-br from-amber-300 to-orange-400" />
                <span className="h-7 w-7 rounded-full border-2 border-white bg-gradient-to-br from-rose-300 to-pink-500" />
                <span className="h-7 w-7 rounded-full border-2 border-white bg-gradient-to-br from-emerald-300 to-teal-500" />
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-violet-200 to-violet-400 text-[10px] font-bold text-violet-800">
                  +
                </span>
              </div>
              <span className="text-sm font-semibold text-slate-800">
                1,293 active users
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm ring-1 ring-white backdrop-blur">
              <svg viewBox="0 0 20 20" fill="#facc15" className="h-4 w-4">
                <path d="M9.05.94a1 1 0 011.9 0l1.7 5.23h5.5a1 1 0 01.59 1.81l-4.45 3.23 1.7 5.23a1 1 0 01-1.54 1.12L10 14.33l-4.45 3.23a1 1 0 01-1.54-1.12l1.7-5.23L1.26 7.98a1 1 0 01.59-1.81h5.5L9.05.94z" />
              </svg>
              4.9 / 5 rating
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3">
          <Image
            src="/login.png"
            alt="Healthcare professional"
            fill
            priority
            className="object-contain object-bottom drop-shadow-2xl"
          />
        </div>
      </aside>

      {/* Right: form panel */}
      <section className="relative z-10 flex w-full items-center justify-center px-6 py-10 lg:w-1/2">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="mb-8 flex items-center justify-center gap-2.5 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 text-white shadow-lg shadow-sky-500/30">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M11 2v7H4v6h7v7h2v-7h7V9h-7V2z" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              MediCare<span className="text-sky-600">.</span>
            </span>
          </div>

          <div className="rounded-2xl border border-white bg-white/70 p-8 shadow-xl shadow-slate-200/60 backdrop-blur-xl sm:p-10">
            <div className="text-center">
              <span className="inline-flex items-center rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 ring-1 ring-inset ring-sky-200">
                Welcome back
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                Sign in to your account
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Access carefully selected facilities and specialists
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Email address
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                      <path d="M2.5 5.5A2.5 2.5 0 015 3h10a2.5 2.5 0 012.5 2.5v9A2.5 2.5 0 0115 17H5a2.5 2.5 0 01-2.5-2.5v-9zm2.79.36l4.71 3.53a.5.5 0 00.6 0l4.71-3.53A1 1 0 0014.5 4.5h-9a1 1 0 00-.21 1.36z" />
                    </svg>
                  </span>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="block w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Password
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                      <path
                        fillRule="evenodd"
                        d="M10 1a4 4 0 00-4 4v3H5a2 2 0 00-2 2v7a2 2 0 002 2h10a2 2 0 002-2v-7a2 2 0 00-2-2h-1V5a4 4 0 00-4-4zm2 7V5a2 2 0 10-4 0v3h4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    placeholder="••••••••"
                    className="block w-full rounded-xl border border-slate-200 bg-white pl-10 pr-11 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400 transition hover:text-slate-700"
                  >
                    {showPassword ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.1A10.7 10.7 0 0112 5c5 0 9 4 10 7-.5 1.4-1.5 2.9-3 4.2M6.6 6.6C4.7 8 3.4 9.7 2.9 11c1 3 5 7 10 7 1.7 0 3.3-.4 4.7-1" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                  />
                  Remember me
                </label>
                <Link
                  href="/forgot-password"
                  className="text-sm font-semibold text-sky-700 hover:text-sky-800"
                >
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#0f1f4a] via-[#162a63] to-[#0f1f4a] px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-900/20 transition hover:shadow-xl hover:shadow-indigo-900/30 focus:outline-none focus:ring-4 focus:ring-sky-200 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-80"
              >
                <span className="relative z-10 inline-flex items-center justify-center gap-2">
                  {submitting ? "Signing in…" : "Sign in"}
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-4 w-4 transition group-hover:translate-x-0.5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition duration-700 group-hover:translate-x-full" />
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-600">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="font-semibold text-sky-700 hover:text-sky-800"
              >
                Sign up
              </Link>
            </p>
          </div>

          <div className="mt-6 flex items-center justify-center gap-5 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-emerald-600">
                <path
                  fillRule="evenodd"
                  d="M10 1l7 3v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V4l7-3zm3.7 7.3a1 1 0 00-1.4-1.4L9 10.2 7.7 8.9a1 1 0 10-1.4 1.4l2 2a1 1 0 001.4 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              HIPAA compliant
            </span>
            <span className="inline-flex items-center gap-1.5">
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-sky-600">
                <path
                  fillRule="evenodd"
                  d="M10 1a4 4 0 00-4 4v3H5a2 2 0 00-2 2v7a2 2 0 002 2h10a2 2 0 002-2v-7a2 2 0 00-2-2h-1V5a4 4 0 00-4-4zm2 7V5a2 2 0 10-4 0v3h4z"
                  clipRule="evenodd"
                />
              </svg>
              256-bit SSL
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
