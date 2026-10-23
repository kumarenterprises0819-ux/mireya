"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

/**
 * Apple-style page transitions.
 * - Every page eases in (drift up + fade) when it appears.
 * - Clicking any internal link first eases the current page out, then navigates.
 * Respects "reduce motion" in the user's OS settings.
 */
const OUT_MS = 480;

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const search = useSearchParams();
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);
  const [entered, setEntered] = useState(false);
  const key = `${pathname}?${search?.toString() ?? ""}`;
  const lastKey = useRef(key);

  // Ease in on first paint and on every route change
  useEffect(() => {
    setLeaving(false);
    setEntered(false);
    const t = window.setTimeout(() => setEntered(true), 60);
    lastKey.current = key;
    return () => window.clearTimeout(t);
  }, [key]);

  // Intercept internal link clicks: ease out, then go
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || a.target === "_blank" || a.hasAttribute("download")) return;
      if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const next = `${url.pathname}?${url.searchParams.toString()}`;
      if (next === lastKey.current && !url.hash) return; // same page
      if (url.hash && url.pathname === window.location.pathname) return; // in-page anchor
      e.preventDefault();
      setLeaving(true);
      window.setTimeout(() => {
        router.push(url.pathname + url.search + url.hash);
        window.scrollTo({ top: 0 });
      }, OUT_MS);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [router]);

  const cls = leaving
    ? "opacity-0 -translate-y-2 scale-[0.995] blur-[6px] duration-[480ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
    : entered
      ? "opacity-100 translate-y-0 scale-100 blur-0 duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
      : "opacity-0 translate-y-4 scale-[1.005] blur-[8px] duration-0";

  return <div className={`transition-[opacity,transform,filter] will-change-[opacity,transform] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:blur-0 ${cls}`}>{children}</div>;
}
