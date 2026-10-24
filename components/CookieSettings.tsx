"use client";

import { useEffect, useState } from "react";
import { create } from "zustand";
import Logo from "./Logo";

/** Opens the cookie-preferences modal from anywhere (footer link, privacy page). */
export const useCookieModal = create<{ open: boolean; show: () => void; close: () => void }>()((set) => ({
  open: false,
  show: () => set({ open: true }),
  close: () => set({ open: false }),
}));

export type CookiePrefs = { analytics: boolean; targeting: boolean };
const KEY = "mireya-cookie-prefs";

export function readCookiePrefs(): CookiePrefs | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CookiePrefs) : null;
  } catch {
    return null;
  }
}

/** Footer link: "Do Not Sell or Share My Personal Information" */
export function CookieSettingsLink({ children, className }: { children: React.ReactNode; className?: string }) {
  const show = useCookieModal((s) => s.show);
  return (
    <button type="button" onClick={show} className={className}>
      {children}
    </button>
  );
}

export default function CookieSettings() {
  const { open, close } = useCookieModal();
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const [prefs, setPrefs] = useState<CookiePrefs>({ analytics: true, targeting: true });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (open) {
      const p = readCookiePrefs();
      if (p) setPrefs(p);
      setSaved(false);
      setMounted(true);
      document.body.style.overflow = "hidden";
      const t = window.setTimeout(() => setShown(true), 20);
      return () => window.clearTimeout(t);
    }
    setShown(false);
    document.body.style.overflow = "";
    const t = window.setTimeout(() => setMounted(false), 450);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  if (!mounted) return null;

  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(prefs));
      // Analytics/ad scripts can check this before loading: window.dispatchEvent(new Event("mireya-cookie-prefs"))
      window.dispatchEvent(new Event("mireya-cookie-prefs"));
    } catch {}
    setSaved(true);
    window.setTimeout(close, 700);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="cookie-title">
      <div onClick={close} className={`absolute inset-0 bg-ink/30 backdrop-blur-md transition-opacity duration-500 ${shown ? "opacity-100" : "opacity-0"}`} />
      <div
        className={`relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-porcelain shadow-2xl transition-[opacity,transform,filter] ${
          shown ? "translate-y-0 scale-100 opacity-100 blur-0 duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)]" : "translate-y-4 scale-[0.98] opacity-0 blur-[6px] duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
        }`}
      >
        <div className="flex items-center justify-between px-7 pt-6">
          <Logo className="h-9 w-auto text-rose" />
          <button type="button" onClick={close} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full bg-petal text-ink/70 transition-colors hover:bg-rose hover:text-white">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto px-7 pb-6 pt-6 font-detail">
          <h2 id="cookie-title" className="font-heading text-[26px] font-semibold leading-tight tracking-heading text-rose sm:text-[30px]">
            Our use of cookies &amp; your preferences
          </h2>
          <p className="mt-3 text-[15px] font-medium leading-relaxed text-ink/80">
            We use cookies and similar technologies to run the site, understand how it&apos;s used and measure our advertising. Mireya does not sell your personal
            information. Choose what you&apos;re comfortable with below and press Save. You&apos;ll need to make this choice again if you clear your browser or use a
            new device. More in our{" "}
            <a href="/policies/privacy" className="underline underline-offset-2 hover:text-rose">
              Privacy Policy
            </a>
            .
          </p>

          <Row title="Strictly necessary" body="Needed for the site to work: your shopping bag, favorites, checkout and security. These can't be switched off here, but you can block them in your browser (the bag won't work without them)." always />
          <Row title="Analytics &amp; personalization" body="Help us understand which pages and products people use so we can improve the site, and remember things like your size. Some are set by third parties who may only use the data to provide the service to us." on={prefs.analytics} onChange={(v) => setPrefs({ ...prefs, analytics: v })} />
          <Row title="Targeting" body="Let us and advertising platforms (such as Meta and Google) see that you visited, so we can show you relevant products and measure our ads. Turning this off is the same as opting out of the sale or sharing of your information." on={prefs.targeting} onChange={(v) => setPrefs({ ...prefs, targeting: v })} />
        </div>

        <div className="px-7 pb-7">
          <button type="button" onClick={save} className="w-full rounded-md bg-ink py-4 font-detail text-[15px] font-normal uppercase tracking-[0.06em] text-white shadow-[0_8px_24px_-12px_rgba(28,16,23,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-wine active:translate-y-0">
            {saved ? "Saved" : "Save settings"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Row({ title, body, always, on, onChange }: { title: string; body: string; always?: boolean; on?: boolean; onChange?: (v: boolean) => void }) {
  return (
    <div className="mt-6 border-t border-ink/10 pt-5">
      <div className="flex items-center justify-between gap-4">
        <p className="font-heading text-[20px] font-semibold tracking-heading text-rose" dangerouslySetInnerHTML={{ __html: title }} />
        {always ? (
          <span className="text-[12px] font-semibold uppercase tracking-wide text-ink/55">Always on</span>
        ) : (
          <button
            type="button"
            role="switch"
            aria-checked={on}
            onClick={() => onChange?.(!on)}
            className="group flex shrink-0 items-center gap-2.5 font-detail text-[12px] font-semibold uppercase tracking-wide text-ink/55"
          >
            <span className="w-7 text-right">{on ? "On" : "Off"}</span>
            <span
              className={`relative block h-[30px] w-[52px] rounded-full border transition-colors duration-300 ${
                on ? "border-rose bg-rose shadow-[inset_0_1px_2px_rgba(0,0,0,0.15)]" : "border-ink/20 bg-sand shadow-[inset_0_1px_2px_rgba(0,0,0,0.08)]"
              }`}
            >
              <span
                className="absolute top-1/2 block h-[24px] w-[24px] -translate-y-1/2 rounded-full bg-white shadow-[0_1px_3px_rgba(28,16,23,0.35)] transition-[left] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-active:scale-95"
                style={{ left: on ? 25 : 2 }}
              />
            </span>
          </button>
        )}
      </div>
      <p className="mt-2 text-[14px] font-medium leading-relaxed text-ink/75">{body}</p>
    </div>
  );
}
