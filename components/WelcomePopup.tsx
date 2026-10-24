"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import ImageSlot from "./ImageSlot";
import { welcome } from "@/lib/home";
import { useAuth } from "@/lib/auth";

const KEY = "mireya-welcome-seen";
const DELAY_MS = 12000; // fallback if they never scroll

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
    let fired = false;
    const fire = () => {
      if (fired) return;
      fired = true;
      setMounted(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
      window.removeEventListener("scroll", onScroll);
    };
    const onScroll = () => window.scrollY > 240 && fire();
    window.addEventListener("scroll", onScroll, { passive: true });
    const t = window.setTimeout(fire, DELAY_MS);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[55] flex justify-center sm:inset-x-auto sm:bottom-5 sm:right-5" role="dialog" aria-labelledby="welcome-title">
      <div
        className={`pointer-events-auto w-full max-h-[88vh] overflow-y-auto rounded-t-2xl bg-porcelain shadow-[0_24px_60px_-20px_rgba(28,16,23,0.45)] ring-1 ring-ink/10 transition-[opacity,transform,filter] sm:w-[340px] sm:rounded-2xl ${
          shown
            ? "translate-y-0 opacity-100 blur-0 duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            : "translate-y-8 opacity-0 blur-[6px] duration-[450ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
        }`}
      >
        {/* Collapse handle (phone) + close */}
        <button type="button" onClick={close} aria-label="Close" className="absolute right-2.5 top-2.5 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/80 text-ink/70 backdrop-blur transition-colors hover:bg-rose hover:text-white">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <ImageSlot src={image} alt="Welcome to Mireya" sizes="(min-width: 640px) 448px, 100vw" className="aspect-[16/10] sm:aspect-[4/3]" />

        <div className="px-5 pb-5 pt-4 text-center sm:px-6 sm:pb-6">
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
              <p className="font-script text-[18px] leading-[1.6] text-rose">{welcome.eyebrow.toLowerCase()}</p>
              <h2 id="welcome-title" className="font-heading text-[30px] font-semibold leading-none tracking-heading text-rose">
                {welcome.title}
              </h2>
              <p className="mx-auto mt-2 max-w-sm font-detail text-[13.5px] font-medium leading-relaxed text-ink/80">{welcome.body}</p>
              <p className="mt-1 font-detail text-[11px] font-medium text-ink/55">{welcome.note}</p>
              <form onSubmit={submit} className="mt-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full rounded-md border border-ink/20 bg-white px-3.5 py-2.5 font-detail text-[14px] font-medium placeholder:text-ink/40 focus:border-rose focus:outline-none"
                />
                {error && <p className="mt-2 text-left font-detail text-[13px] font-semibold text-rose">{error}</p>}
                <p className="mt-2 font-detail text-[10.5px] font-medium leading-relaxed text-ink/55">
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
                <button type="submit" disabled={busy} className="mt-2.5 w-full rounded-md bg-ink py-3 font-detail text-[14px] font-normal uppercase tracking-[0.06em] text-white transition-colors hover:bg-wine disabled:opacity-60">
                  {busy ? "One moment…" : welcome.cta}
                </button>
              </form>
              <p className="mt-3 font-detail text-[12px] font-medium text-ink/60">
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
