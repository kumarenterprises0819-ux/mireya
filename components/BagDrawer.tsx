"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import ProductImage from "./ProductImage";
import { useBagDrawer, useCart } from "@/lib/cart";
import { money } from "@/lib/format";

/** Slides in from the right after "Add to bag". Glass backdrop, same easing as the page transitions. */
export default function BagDrawer() {
  const { open, item, close } = useBagDrawer();
  const items = useCart((s) => s.items);
  const count = items.reduce((n, i) => n + i.qty, 0);
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (open) {
      setMounted(true);
      const t = window.setTimeout(() => setShown(true), 20);
      return () => window.clearTimeout(t);
    }
    setShown(false);
    const t = window.setTimeout(() => setMounted(false), 500);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => close(), [pathname, close]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  if (!mounted || !item) return null;
  const saving = item.compareAtCents && item.compareAtCents > item.priceCents ? (item.compareAtCents - item.priceCents) * item.qty : 0;
  const pct = saving ? Math.round((1 - item.priceCents / item.compareAtCents!) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Added to your bag">
      <div onClick={close} className={`absolute inset-0 bg-ink/30 backdrop-blur-sm transition-opacity duration-500 ${shown ? "opacity-100" : "opacity-0"}`} />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-porcelain shadow-2xl transition-[transform,opacity,filter] ${
          shown ? "translate-x-0 opacity-100 blur-0 duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)]" : "translate-x-6 opacity-0 blur-[4px] duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
        }`}
      >
        <div className="flex items-center justify-between px-6 pt-6">
          <p className="flex items-center gap-2 font-heading text-[24px] font-semibold tracking-heading text-rose">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <circle cx="12" cy="12" r="9" />
              <path d="m8 12 3 3 5-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Added to your bag
          </p>
          <button type="button" onClick={close} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full hover:bg-petal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {saving > 0 && (
          <div className="mx-6 mt-5 border-b border-ink/15 pb-4 font-detail">
            <p className="text-[16px] font-semibold text-rose">Up to {pct}% off</p>
            <p className="mt-0.5 text-[13px] font-medium text-ink/70">✓ You&apos;re saving {money(saving)} with this offer.</p>
          </div>
        )}

        <div className="flex gap-4 px-6 pt-5">
          <div className="w-24 shrink-0">
            <ProductImage src={item.image} alt={item.name} sizes="96px" className="!rounded-md" />
          </div>
          <div className="font-detail">
            <p className="font-heading text-[18px] font-semibold leading-tight tracking-heading text-rose">{item.name}</p>
            <p className="mt-1 text-[14px] font-medium text-ink/70">
              {item.color ? `${item.color} · ` : ""}
              {item.size}
            </p>
            <p className="mt-1 text-[14px] font-medium text-ink/70">Qty: {item.qty}</p>
            <p className="mt-2 text-[16px] font-semibold text-rose">
              {money(item.priceCents)}
              {saving > 0 && <span className="ml-2 text-[13px] font-medium text-ink/45 line-through">{money(item.compareAtCents!)}</span>}
            </p>
          </div>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-3 border-t border-ink/15 px-6 py-5">
          <button type="button" onClick={close} className="rounded-md border border-ink py-3.5 font-detail text-[14px] font-normal uppercase tracking-[0.06em] transition-colors hover:bg-petal">
            Keep shopping
          </button>
          <Link href="/cart" onClick={close} className="rounded-md bg-ink py-3.5 text-center font-detail text-[14px] font-normal uppercase tracking-[0.06em] text-white transition-colors hover:bg-wine">
            View bag ({count})
          </Link>
        </div>
      </aside>
    </div>
  );
}
