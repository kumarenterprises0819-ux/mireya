"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { AUTH_ENABLED, supabaseBrowser, useAuth } from "@/lib/auth";

/**
 * "Hi there!" sign-in pop-up. Email → magic link (no passwords).
 * Frosted backdrop + the same blur/ease motion as the rest of the site.
 */
export default function AccountModal() {
  const { modal, closeModal, user, init } = useAuth();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => init(), [init]);
  useEffect(() => closeModal(), [pathname, closeModal]);

  useEffect(() => {
    if (modal) {
      setMounted(true);
      setSent(false);
      setError(null);
      document.body.style.overflow = "hidden";
      const t = window.setTimeout(() => setShown(true), 20);
      return () => window.clearTimeout(t);
    }
    setShown(false);
    document.body.style.overflow = "";
    const t = window.setTimeout(() => setMounted(false), 450);
    return () => window.clearTimeout(t);
  }, [modal]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeModal();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeModal]);

  // Signed in while modal open → close it
  useEffect(() => {
    if (user && modal) closeModal();
  }, [user, modal, closeModal]);

  if (!mounted) return null;

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const clean = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return setError("Enter a valid email.");
    if (!AUTH_ENABLED) return setError("Sign-in is not available in demo mode.");
    setBusy(true);
    setError(null);
    const { error } = await supabaseBrowser().auth.signInWithOtp({
      email: clean,
      options: { emailRedirectTo: `${window.location.origin}/account` },
    });
    setBusy(false);
    if (error) return setError(error.message);
    setSent(true);
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="account-title">
      <div onClick={closeModal} className={`absolute inset-0 bg-ink/30 backdrop-blur-md transition-opacity duration-500 ${shown ? "opacity-100" : "opacity-0"}`} />
      <div
        className={`relative w-full max-w-md rounded-2xl bg-porcelain px-7 pb-8 pt-7 text-center shadow-2xl transition-[opacity,transform,filter] ${
          shown ? "translate-y-0 scale-100 opacity-100 blur-0 duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)]" : "translate-y-4 scale-[0.98] opacity-0 blur-[6px] duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
        }`}
      >
        <button type="button" onClick={closeModal} aria-label="Close" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-ink/60 transition-colors hover:bg-petal hover:text-rose">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        </button>

        <Logo className="mx-auto h-11 w-auto text-rose" />

        {sent ? (
          <>
            <h2 id="account-title" className="mt-7 font-heading text-[30px] font-semibold leading-tight tracking-heading text-rose">
              Check your inbox
            </h2>
            <p className="mt-3 font-detail text-[15px] font-medium leading-relaxed text-ink/80">
              We sent a sign-in link to <span className="font-semibold text-ink">{email.trim()}</span>. Tap it on this device and you&apos;re in — no password needed.
            </p>
            <button type="button" onClick={() => setSent(false)} className="mt-6 font-detail text-[14px] font-semibold text-ink/60 underline-offset-2 hover:text-rose hover:underline">
              Use a different email
            </button>
          </>
        ) : (
          <>
            <h2 id="account-title" className="mt-7 font-heading text-[32px] font-semibold leading-tight tracking-heading text-rose">
              Hi there!
            </h2>
            <p className="mt-2 font-detail text-[15px] font-medium text-ink/75">Enter your email to sign in or create an account</p>
            <form onSubmit={send} className="mt-6">
              <input
                type="email"
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email *"
                className="w-full rounded-md border border-ink/20 bg-white px-4 py-3.5 font-detail text-[15px] font-medium placeholder:text-ink/40 focus:border-rose focus:outline-none"
              />
              {error && <p className="mt-2 text-left font-detail text-[13px] font-semibold text-rose">{error}</p>}
              <button type="submit" disabled={busy} className="mt-3 w-full rounded-md bg-ink py-4 font-detail text-[16px] font-normal uppercase tracking-[0.06em] text-white transition-colors hover:bg-wine disabled:opacity-60">
                {busy ? "Sending…" : "Continue"}
              </button>
            </form>
            <p className="mt-5 font-detail text-[12px] font-medium leading-relaxed text-ink/55">
              By continuing you agree to our{" "}
              <Link href="/policies/terms" onClick={closeModal} className="underline underline-offset-2 hover:text-rose">
                Terms of Use
              </Link>{" "}
              and{" "}
              <Link href="/policies/privacy" onClick={closeModal} className="underline underline-offset-2 hover:text-rose">
                Privacy Policy
              </Link>
              .
            </p>
          </>
        )}
      </div>
    </div>
  );
}
