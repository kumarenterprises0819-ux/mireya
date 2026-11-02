"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ProductImage from "./ProductImage";
import { useBagDrawer, useCart } from "@/lib/cart";
import { money } from "@/lib/format";
import type { ProductWithVariants } from "@/lib/types";

/** "Complete the set" cards with a "+ Add item" that opens a size row and adds straight to the bag. */
export default function CompleteTheSet({ products }: { products: ProductWithVariants[] }) {
  const add = useCart((s) => s.add);
  const show = useBagDrawer((s) => s.show);
  const [picking, setPicking] = useState<string | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const updateArrows = () => {
    const t = track.current;
    if (!t) return;
    setCanLeft(t.scrollLeft > 4);
    setCanRight(t.scrollLeft + t.clientWidth < t.scrollWidth - 4);
  };
  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [products.length]);

  const scrollBy = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.7, behavior: "smooth" });

  if (products.length === 0) return null;

  const addItem = (p: ProductWithVariants, variantId: string) => {
    const v = p.variants.find((x) => x.id === variantId)!;
    const item = {
      variantId: v.id,
      productId: p.id,
      slug: p.slug,
      name: p.name,
      size: v.size,
      color: p.color,
      priceCents: p.price_cents,
      compareAtCents: p.compare_at_cents,
      image: p.images?.[0] ?? null,
    };
    add(item);
    show({ ...item, qty: 1 });
    setPicking(null);
  };

  return (
    <div className="mt-9">
      <p className="flex items-center gap-3 font-heading text-[22px] italic font-normal tracking-heading text-rose">
        <span className="h-px flex-1 bg-ink/15" />
        Complete the set
        <span className="h-px flex-1 bg-ink/15" />
      </p>
      <div className="mt-3 rounded-md bg-petal px-4 py-2.5">
        <p className="font-heading text-[20px] italic font-medium leading-none tracking-heading text-rose">Free US shipping over $75</p>
        <p className="mt-1 font-detail text-[12px] font-medium text-ink/70">Start adding items to unlock the offer</p>
      </div>
      <div className="relative">
      <div ref={track} onScroll={updateArrows} className="scrollbar-none -mx-2 mt-4 flex gap-3 overflow-x-auto px-2 pb-4 pt-1 snap-x scroll-pl-2">
        {products.map((p) => {
          const onSale = !!p.compare_at_cents && p.compare_at_cents > p.price_cents;
          const pct = onSale ? Math.round((1 - p.price_cents / p.compare_at_cents!) * 100) : 0;
          const inStock = p.variants.filter((v) => v.stock > 0);
          const open = picking === p.id;
          return (
            <div key={p.id} className="w-[calc((100%-1.25rem)/2.2)] lg:w-[calc((100%-2.25rem)/3.3)] shrink-0 snap-start rounded-md bg-white shadow-[3px_4px_10px_-2px_rgba(28,16,23,0.10)]">
              <Link href={`/product/${p.slug}`}>
                <ProductImage src={p.images?.[0]} alt={p.name} sizes="15vw" className="!rounded-b-none !rounded-t-lg" />
              </Link>
              <div className="px-2.5 pb-2.5 pt-2 font-detail">
                <Link href={`/product/${p.slug}`} className="block truncate font-heading text-[15px] font-medium tracking-heading text-rose hover:text-rose-deep">
                  {p.name}
                </Link>
                <p className="mt-1 font-didot text-[18px] font-bold leading-none text-ink">
                  {money(p.price_cents)}
                  {onSale && <span className="ml-1.5 font-heading text-[12px] font-medium text-ink/45 line-through">{money(p.compare_at_cents!)}</span>}
                </p>
                {onSale && <p className="mt-1 font-heading text-[13px] font-medium text-rose">Up to {pct}% off</p>}

                {open ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {inStock.map((v) => (
                      <button key={v.id} type="button" onClick={() => addItem(p, v.id)} className="rounded border border-ink/25 bg-white px-1.5 py-0.5 text-[11px] font-semibold hover:border-ink hover:bg-petal">
                        {v.size}
                      </button>
                    ))}
                    {inStock.length === 0 && <span className="text-[12px] text-ink/60">Sold out</span>}
                  </div>
                ) : (
                  <button type="button" onClick={() => setPicking(p.id)} className="mt-3 flex items-center gap-1 text-[13px] font-semibold text-ink hover:text-rose">
                    <span className="text-[16px] leading-none">+</span> <span className="underline underline-offset-[3px]">Add item</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {products.length > 3 && (
        <>
          <Arrow dir={-1} visible={canLeft} onClick={() => scrollBy(-1)} />
          <Arrow dir={1} visible={canRight} onClick={() => scrollBy(1)} />
        </>
      )}
      </div>
    </div>
  );
}

function Arrow({ dir, visible, onClick }: { dir: 1 | -1; visible: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={dir === 1 ? "Scroll right" : "Scroll left"}
      onClick={onClick}
      tabIndex={visible ? 0 : -1}
      className={`absolute top-[36%] grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-[0_3px_12px_rgba(28,16,23,0.16)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 ${dir === 1 ? "right-1" : "left-1"} ${visible ? "opacity-100" : "pointer-events-none scale-75 opacity-0"}`}
    >
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={dir === 1 ? "m9 6 6 6-6 6" : "m15 6-6 6 6 6"} />
      </svg>
    </button>
  );
}
