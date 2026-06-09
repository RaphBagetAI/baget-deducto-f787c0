"use client";

import { useState, type FormEvent, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

const AFTER_AUTH_DEFAULT = "/dashboard";

function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);

    const requested = searchParams.get("callbackUrl");
    const callbackUrl =
      requested && requested.startsWith("/") && !requested.startsWith("//") ? requested : AFTER_AUTH_DEFAULT;

    const { error: signInError } = await authClient.signIn.email({ email, password });
    if (signInError) {
      setError(signInError.message ?? "Invalid email or password. Please try again.");
      setPending(false);
      return;
    }
    router.push(callbackUrl);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div>
        <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
          Email Address
        </label>
        <input
          id="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="alex@designer.com"
          className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 shadow-inner focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all duration-200"
        />
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Password
          </label>
        </div>
        <input
          id="password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="••••••••"
          className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 shadow-inner focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all duration-200"
        />
      </div>

      {error ? (
        <div role="alert" className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium leading-relaxed">
          ⚠️ {error}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="w-full relative group overflow-hidden rounded-full bg-accent text-on-accent px-5 py-3 text-sm font-bold shadow-cta hover:bg-accent/90 transition-all duration-200 cursor-pointer border-none disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span className="relative z-10">{pending ? "Signing in…" : "Sign In to Deducto"}</span>
      </button>
    </form>
  );
}

export default function SignInPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg-alt px-4 py-12 relative overflow-hidden selection:bg-accent-soft selection:text-accent">
      {/* Decorative gradient glowing spots */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/10 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-10 -right-10 w-96 h-96 bg-accent/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center p-2 shadow-cta group-hover:scale-105 transition-all duration-200">
              <svg className="w-6 h-6 text-on-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="3" y="3" width="18" height="18" rx="4" />
                <path d="M7 14h10M7 10h6" strokeLinecap="round" />
              </svg>
            </div>
            <span className="font-display text-2xl font-bold tracking-tight text-white">Deducto</span>
          </Link>
          <h1 className="mt-8 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Welcome back
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            Sign in to access your secure private expense ledger.
          </p>
        </div>

        {/* Form Container */}
        <div className="mt-10 rounded-2xl border border-white/5 bg-slate-900/60 backdrop-blur-xl p-8 sm:p-10 shadow-lg">
          <Suspense fallback={
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
              <p className="text-xs text-slate-400 font-medium">Loading form...</p>
            </div>
          }>
            <SignInForm />
          </Suspense>

          <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs text-slate-400">
            No account yet?{" "}
            <Link href="/sign-up" className="font-bold text-accent hover:text-accent/90 transition-colors">
              Create one free
            </Link>
          </div>
        </div>

        {/* Footer info */}
        <p className="mt-8 text-center text-[11px] text-slate-500 leading-relaxed max-w-xs mx-auto">
          Secure, direct-to-device database connection. Deducto respects your absolute privacy.
        </p>
      </div>
    </main>
  );
}
