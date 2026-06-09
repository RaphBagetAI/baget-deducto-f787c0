"use client";

import { useState, type FormEvent, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

const AFTER_AUTH_DEFAULT = "/dashboard";

function SignUpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [roscaConsent, setRoscaConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!roscaConsent) {
      setError("Please agree to the terms and authorize automatic renewal to proceed.");
      return;
    }

    setPending(true);

    const requested = searchParams.get("callbackUrl");
    const callbackUrl =
      requested && requested.startsWith("/") && !requested.startsWith("//") ? requested : AFTER_AUTH_DEFAULT;

    const { error: signUpError } = await authClient.signUp.email({ email, password, name });
    if (signUpError) {
      setError(signUpError.message ?? "Something went wrong. Please try again.");
      setPending(false);
      return;
    }
    router.push(callbackUrl);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-4">
      <div>
        <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
          Your Name
        </label>
        <input
          id="name"
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Alex Freelancer"
          className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 shadow-inner focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all duration-200"
        />
      </div>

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
        <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
          Password
        </label>
        <input
          id="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="•••••••• (min 8 chars)"
          className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 shadow-inner focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all duration-200"
        />
      </div>

      {/* ROSCA Compliance Mandatory Unchecked Checkbox */}
      <div className="p-4 bg-slate-950 border border-white/5 rounded-xl space-y-3">
        <span className="text-[9px] font-bold text-accent uppercase tracking-wider block">Auto-Renewal Disclosure</span>
        <p className="text-[9px] text-slate-400 leading-normal">
          <strong>Renewal Terms:</strong> By clicking "Create Account", you authorize Deducto to start your account and automatically renew your selected plan ($8.00 per month or $69.00 per year) until you cancel. Cancel anytime online in exactly two clicks from your billing settings or by emailing our support team.
        </p>

        <div className="flex items-start gap-2 pt-1">
          <input
            type="checkbox"
            id="rosca_billing_consent"
            checked={roscaConsent}
            onChange={(e) => setRoscaConsent(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-white/10 text-accent bg-slate-950 focus:ring-accent focus:ring-offset-slate-950 cursor-pointer"
            required
          />
          <label htmlFor="rosca_billing_consent" className="text-[10px] text-slate-300 font-medium leading-tight cursor-pointer select-none">
            I authorize automatic renewals at the standard plan rate ($8/mo or $69/yr) until I cancel. I accept the Terms of Service & Cancellation Policy.
          </label>
        </div>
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
        <span className="relative z-10">{pending ? "Creating account…" : "Create Your Free Trial"}</span>
      </button>

      <p className="text-[9px] text-slate-500 text-center leading-normal">
        🔒 Secured SSL checkout. Cancel instantly anytime. Supported by Negative-Option FTC Guidelines.
      </p>
    </form>
  );
}

export default function SignUpPage() {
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
            Get started today
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            Sign up in 30 seconds. No credit card required to try.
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
            <SignUpForm />
          </Suspense>

          <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs text-slate-400">
            Already have an account?{" "}
            <Link href="/sign-in" className="font-bold text-accent hover:text-accent/90 transition-colors">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
