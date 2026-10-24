"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ProductCard from "./ProductCard";
import { CATEGORY_LABELS } from "@/lib/format";
import type { Product } from "@/lib/types";

const SUGGESTIONS = ["Lace bra", "Satin", "Babydoll", "Thong", "Sleep set", "Scarlet"];

/**
 * Full-screen search. Opens over frosted glass with the same blur/ease motion as page transitions.
 * Filters products live as you type; Enter goes to the shop page with the query.
 */
export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [products, setProducts] = useState<Product[] | null>(null);
  const [shown, setShown] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Mount → ease in; close → ease out then unmount
  const [mounted, setMounted] = useState(open);
  useEffect(() => {
    if (open) {
      setMounted(true);
      const t = window.setTimeout(() => setShown(true), 30);
      document.body.style.overflow = "hidden";
      return () => window.clearTimeout(t);
    }
    setShown(false);
    document.body.style.overflow = "";
    const t = window.setTimeout(() => setMounted(false), 420);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (open) {
      setQ("");
      window.setTimeout(() => input.current?.focus({ preventScroll: true }), 200);
      if (!products) fetch("/api/products").then((r) => r.json()).then(setProducts).catch(() => setProducts([]));
    }
  }, [open, products]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term || !products) return [];
    const seen = new Set<string>();
    return products.filter((p) => {
      const hay = `${p.name} ${p.color ?? ""} ${CATEGORY_LABELS[p.category] ?? ""} ${p.description ?? ""}`.toLowerCase();
      if (!hay.includes(term)) return false;
      const key = `${p.name}|${p.category}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [q, products]);

  if (!mounted) return null;

  const submit = () => {
    if (!q.trim()) return;
    onClose();
    router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <div
      className={`fixed inset-0 z-50 overflow-y-auto bg-porcelain/85 backdrop-blur-2xl backdrop-saturate-150 transition-opacity will-change-[opacity] ${
        shown ? "opacity-100 duration-[500ms] ease-[cubic-bezier(0.16,1,0.3,1)]" : "opacity-0 duration-[350ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      <div
        className={`container-site pb-16 pt-5 transition-[opacity,transform,filter] will-change-[opacity,transform] lg:pt-10 ${
          shown ? "translate-y-0 opacity-100 blur-0 duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)]" : "-translate-y-3 opacity-0 blur-[6px] duration-[300ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
        }`}
        style={{ transitionDelay: shown ? "80ms" : "0ms" }}
      >
        <div className="flex items-start justify-between gap-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
            className="flex-1"
          >
            <div className="flex items-center gap-3 border-b-2 border-ink/25 pb-2.5 focus-within:border-rose sm:gap-4 sm:pb-3">
              <SearchIcon />
              <input
                ref={input}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search bras, lingerie, sleep…"
                className="w-full bg-transparent font-heading text-[22px] font-medium tracking-heading text-rose placeholder:text-rose/40 focus:outline-none sm:text-[36px]"
              />
            </div>
          </form>
          <button type="button" onClick={onClose} aria-label="Close search" className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full hover:bg-petal sm:mt-2 sm:h-10 sm:w-10">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {!q.trim() ? (
          <div className="mt-8">
            <p className="font-detail text-[13px] font-semibold uppercase tracking-wide text-ink/55">Popular searches</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => setQ(s)} className="rounded-md bg-petal px-3 py-1.5 font-detail text-[13px] font-semibold hover:bg-rose hover:text-white sm:px-3.5 sm:py-2 sm:text-[14px]">
                  {s}
                </button>
              ))}
            </div>
            <p className="mt-8 font-detail text-[13px] font-semibold uppercase tracking-wide text-ink/55">Browse</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 font-heading text-[18px] font-semibold tracking-heading text-[#9e1f55] sm:gap-x-8 sm:text-[22px]">
              {Object.entries(CATEGORY_LABELS).map(([c, l]) => (
                <Link key={c} href={`/shop?c=${c}`} onClick={onClose} className="hover:text-rose">
                  {l.toLowerCase()}
                </Link>
              ))}
            </div>
          </div>
        ) : products === null ? (
          <p className="mt-8 font-detail text-[15px] font-medium text-ink/60">Searching…</p>
        ) : results.length === 0 ? (
          <div className="mt-8">
            <p className="font-heading text-[24px] font-semibold tracking-heading text-rose">No results for “{q}”</p>
            <p className="mt-1 font-detail text-[15px] font-medium text-ink/70">Try a different word, or browse a category above.</p>
          </div>
        ) : (
          <div className="mt-8">
            <p className="font-detail text-[14px] font-medium text-ink/70">
              {results.length} {results.length === 1 ? "style" : "styles"} for “{q}”
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4 lg:gap-x-4" onClick={(e) => (e.target as HTMLElement).closest("a") && onClose()}>
              {results.slice(0, 8).map((p) => (
                <ProductCard key={p.id} product={p} colors={products!.filter((x) => x.name === p.name && x.category === p.category)} />
              ))}
            </div>
            {results.length > 8 && (
              <button type="button" onClick={submit} className="btn-primary mt-8 rounded-md px-7 py-3 font-detail text-[15px] font-normal uppercase tracking-[0.06em]">
                See all {results.length} results
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="shrink-0 text-rose sm:h-7 sm:w-7" aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  );
}
