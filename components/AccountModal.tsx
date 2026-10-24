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
  const [social, setSocial] = useState<string | null>(null);

  async function oauth(provider: "google" | "apple" | "facebook") {
    if (!AUTH_ENABLED) return setError("Sign-in is not available in demo mode.");
    setSocial(provider);
    setError(null);
    const { error } = await supabaseBrowser().auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/account` },
    });
    if (error) {
      setSocial(null);
      setError(error.message);
    }
  }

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
            <p className="mt-6 flex items-center gap-3 font-detail text-[12px] font-semibold uppercase tracking-wide text-ink/50">
              <span className="h-px flex-1 bg-ink/15" />
              or sign in with
              <span className="h-px flex-1 bg-ink/15" />
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <button type="button" onClick={() => oauth("facebook")} disabled={!!social} aria-label="Continue with Facebook" className="grid h-12 place-items-center rounded-md bg-[#1877F2] text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.4V14h2.8v8h3.3Z" /></svg>
              </button>
              <button type="button" onClick={() => oauth("apple")} disabled={!!social} aria-label="Continue with Apple" className="grid h-12 place-items-center rounded-md bg-ink text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.3 1.2 9.7.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.6-1-2.6-3.8ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.6-2.8 1.4-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.5 2.8-1.3Z" /></svg>
              </button>
              <button type="button" onClick={() => oauth("google")} disabled={!!social} aria-label="Continue with Google" className="grid h-12 place-items-center rounded-md border border-ink/15 bg-white transition-transform hover:-translate-y-0.5 disabled:opacity-60">
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.3-.2-1.9H12v3.7h5.4c-.2 1.2-.9 2.3-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3Z" /><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6C4.8 19.8 8.1 22 12 22Z" /><path fill="#FBBC05" d="M6.4 13.9c-.2-.6-.3-1.2-.3-1.9s.1-1.3.3-1.9V7.5H3.1C2.4 8.9 2 10.4 2 12s.4 3.1 1.1 4.5l3.3-2.6Z" /><path fill="#EA4335" d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.8-2.8C16.9 3 14.7 2 12 2 8.1 2 4.8 4.2 3.1 7.5l3.3 2.6C7.2 7.7 9.4 5.9 12 5.9Z" /></svg>
              </button>
            </div>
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
