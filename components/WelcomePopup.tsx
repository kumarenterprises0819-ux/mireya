"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import ImageSlot from "./ImageSlot";
import { welcome } from "@/lib/home";
import { useAuth } from "@/lib/auth";

const KEY = "mireya-welcome-seen";
const DELAY_MS = 2500; // after the page settles

/**
 * First-visit welcome: photo on top, "Extra 15% off" + email sign-up below.
 * Slides up from the bottom (phone) / fades in centred (desktop) with the site's blur-and-settle motion.
 * Collapses with the same motion; remembered for 30 days.
 */
export default function WelcomePopup({ image }: { image: string | null }) {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pathname = usePathname();
  const openAccount = useAuth((s) => s.openModal);

  useEffect(() => {
    if (!welcome.show) return;
    if (pathname?.startsWith("/admin") || pathname === "/checkout" || pathname?.startsWith("/checkout/")) return;
    try {
      const seen = Number(localStorage.getItem(KEY) ?? 0);
      if (Date.now() - seen < 30 * 86400000) return;
    } catch {}
    const t = window.setTimeout(() => {
      setMounted(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    }, DELAY_MS);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.body.style.overflow = shown ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mounted, shown]);

  const close = () => {
    try {
      localStorage.setItem(KEY, String(Date.now()));
    } catch {}
    setShown(false);
    window.setTimeout(() => setMounted(false), 500);
  };

  useEffect(() => {
    if (!mounted) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted]);

  if (!mounted) return null;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const clean = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return setError("Enter a valid email.");
    setBusy(true);
    setError(null);
    try {
      await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: clean, source: "welcome-popup" }) });
    } catch {}
    setBusy(false);
    setDone(true);
    try {
      localStorage.setItem(KEY, String(Date.now()));
    } catch {}
  }

  return (
    <div className="fixed inset-0 z-[55] flex items-end justify-center sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="welcome-title">
      <div onClick={close} className={`absolute inset-0 bg-ink/35 backdrop-blur-md transition-opacity duration-500 ${shown ? "opacity-100" : "opacity-0"}`} />
      <div
        className={`relative w-full max-h-[92vh] overflow-y-auto rounded-t-2xl bg-porcelain shadow-2xl transition-[opacity,transform,filter] sm:max-w-md sm:rounded-2xl ${
          shown
            ? "translate-y-0 scale-100 opacity-100 blur-0 duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            : "translate-y-10 scale-[0.98] opacity-0 blur-[6px] duration-[450ms] ease-[cubic-bezier(0.65,0,0.35,1)] sm:translate-y-4"
        }`}
      >
        {/* Collapse handle (phone) + close */}
        <button type="button" onClick={close} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/80 text-ink/70 backdrop-blur transition-colors hover:bg-rose hover:text-white">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <ImageSlot src={image} alt="Welcome to Mireya" sizes="(min-width: 640px) 448px, 100vw" className="aspect-[4/3] sm:aspect-[5/4]" />

        <div className="px-6 pb-7 pt-6 text-center">
          {done ? (
            <>
              <p className="font-script text-[24px] leading-[1.6] text-rose">you&apos;re in</p>
              <h2 id="welcome-title" className="font-heading text-[30px] font-semibold leading-tight tracking-heading text-rose">
                Here&apos;s your code
              </h2>
              <p className="mx-auto mt-4 inline-block rounded-md border border-dashed border-rose px-5 py-2.5 font-detail text-[22px] font-semibold tracking-[0.12em] text-rose">{welcome.code}</p>
              <p className="mt-3 font-detail text-[14px] font-medium text-ink/70">Enter it at checkout. We&apos;ve also emailed it to you.</p>
              <button type="button" onClick={close} className="mt-6 w-full rounded-md bg-ink py-3.5 font-detail text-[16px] font-normal uppercase tracking-[0.06em] text-white hover:bg-wine">
                Start shopping
              </button>
            </>
          ) : (
            <>
              <p className="font-script text-[22px] leading-[1.6] text-rose sm:text-[24px]">{welcome.eyebrow.toLowerCase()}</p>
              <h2 id="welcome-title" className="font-heading text-[36px] font-semibold leading-none tracking-heading text-rose sm:text-[42px]">
                {welcome.title}
              </h2>
              <p className="mx-auto mt-3 max-w-sm font-detail text-[15px] font-medium leading-relaxed text-ink/80">{welcome.body}</p>
              <p className="mt-1.5 font-detail text-[12px] font-medium text-ink/55">{welcome.note}</p>
              <form onSubmit={submit} className="mt-5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full rounded-md border border-ink/20 bg-white px-4 py-3.5 font-detail text-[15px] font-medium placeholder:text-ink/40 focus:border-rose focus:outline-none"
                />
                {error && <p className="mt-2 text-left font-detail text-[13px] font-semibold text-rose">{error}</p>}
                <p className="mt-2.5 font-detail text-[11px] font-medium leading-relaxed text-ink/55">
                  By signing up you agree to our{" "}
                  <Link href="/policies/terms" onClick={close} className="underline underline-offset-2">
                    Terms of Use
                  </Link>{" "}
                  and{" "}
                  <Link href="/policies/privacy" onClick={close} className="underline underline-offset-2">
                    Privacy Policy
                  </Link>
                  .
                </p>
                <button type="submit" disabled={busy} className="mt-3 w-full rounded-md bg-ink py-4 font-detail text-[16px] font-normal uppercase tracking-[0.06em] text-white transition-colors hover:bg-wine disabled:opacity-60">
                  {busy ? "One moment…" : welcome.cta}
                </button>
              </form>
              <p className="mt-4 font-detail text-[13px] font-medium text-ink/60">
                Already a member?{" "}
                <button
                  type="button"
                  onClick={() => {
                    close();
                    window.setTimeout(openAccount, 400);
                  }}
                  className="font-semibold text-ink underline underline-offset-2 hover:text-rose"
                >
                  Sign in
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
