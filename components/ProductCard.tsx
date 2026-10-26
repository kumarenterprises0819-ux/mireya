"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ProductImage from "./ProductImage";
import { CATEGORY_LABELS, swatchHex } from "@/lib/format";
import { sitewideSale } from "@/lib/home";
import { useWishlist } from "@/lib/wishlist";
import type { Product } from "@/lib/types";

const NEW_DAYS = 45;

/**
 * Product card.
 * `colors` = this product plus other color versions of the same style (same name).
 * Clicking a swatch switches the card to that color.
 */
export default function ProductCard({
  product,
  colors,
  priority = false,
  priceStyle = "simple",
}: {
  product: Product;
  colors?: Product[];
  priority?: boolean;
  /** "simple" = "USD 30.00" (home page rows); "sale" = Didot price with the was-price and sale line (shop listing). */
  priceStyle?: "simple" | "sale";
}) {
  const options = colors && colors.length > 1 ? colors : [product];
  const [active, setActive] = useState(product);
  useEffect(() => setActive(product), [product]);

  const ownCompare = active.compare_at_cents && active.compare_at_cents > active.price_cents ? active.compare_at_cents : null;
  const compareAt = ownCompare ?? (sitewideSale.active ? Math.round((active.price_cents * 100) / (100 - sitewideSale.pct)) : null);
  const onSale = compareAt !== null;
  const pct = onSale ? Math.round((1 - active.price_cents / compareAt) * 100) : 0;
  const isNew = Date.now() - new Date(active.created_at).getTime() < NEW_DAYS * 86400000;
  const label = active.featured ? "Bestseller" : isNew ? "New Style" : onSale ? "Sale" : null;

  return (
    <div className="group">
      <div className="relative">
        <Link href={`/product/${active.slug}`} className="block">
          <ProductImage src={active.images?.[0]} alt={active.name} priority={priority} />
          {active.images?.[1] && (
            <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
              <ProductImage src={active.images[1]} alt="" />
            </div>
          )}
        </Link>
        {label && (
          <span className="absolute left-2 top-2 rounded bg-white/95 px-2 py-0.5 font-detail text-[11px] font-semibold tracking-normal text-ink shadow-sm sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[13px]">
            {label}
          </span>
        )}
        <HeartButton id={active.id} />
      </div>

      <div className="mt-2 sm:mt-3">
        {/* Color swatches */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {options.map((o) => {
            const selected = o.id === active.id;
            return (
              <button
                key={o.id}
                type="button"
                aria-label={o.color ?? o.name}
                aria-pressed={selected}
                onClick={() => setActive(o)}
                className={`h-6 w-6 rounded-md border-2 transition sm:h-8 sm:w-8 sm:rounded-lg ${
                  selected ? "border-ink ring-2 ring-white ring-inset" : "border-transparent hover:border-ink/30"
                }`}
                style={{ background: o.images?.[0] ? `center/cover url(${o.images[0]})` : swatchHex(o.color ?? "") }}
              />
            );
          })}
        </div>

        <Link href={`/product/${active.slug}`} className="mt-1.5 block sm:mt-2">
          {/* Name: Cormorant Garamond SemiBold, brand pink */}
          <p className="truncate font-heading text-[18px] font-bold leading-[1.1] tracking-[-0.045em] text-rose sm:text-[23px]">{active.name}</p>
          {/* Subtitle: Rajdhani SemiBold */}
          <p className="-mt-0.5 font-detail text-[12px] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[14px]">
            {active.color ? `${active.color} ${CATEGORY_LABELS[active.category]}` : CATEGORY_LABELS[active.category]}
          </p>
          {priceStyle === "simple" ? (
            /* Price: Cormorant Garamond Bold, brand pink, lining figures */
            <PriceCode cents={active.price_cents} className="mt-1.5 text-[18px] sm:mt-2.5 sm:text-[22px]" />
          ) : (
            <>
              {/* Price: Didot Bold, brand pink; "was" price grey */}
              <p className="mt-1.5 flex items-baseline gap-2 sm:mt-2.5">
                <Price cents={active.price_cents} className="text-[18px] text-rose sm:text-[21px]" />
                {onSale && <Price cents={compareAt!} className="text-[13px] text-ink/50 line-through sm:text-[15px]" />}
              </p>
              {onSale && (
                <p className="mt-1 font-heading text-[13px] font-bold text-rose sm:text-[14px]">
                  {pct}% {sitewideSale.label}
                </p>
              )}
            </>
          )}
        </Link>
      </div>
    </div>
  );
}

/**
 * "U$D 30.00" in Cormorant Garamond Bold. The letters, the $ and the number are three sizes
 * (ratio 19.6 : 24.6 : 28.1), so the $ and digits don't look small next to the letters.
 */
function PriceCode({ cents, className = "" }: { cents: number; className?: string }) {
  return (
    <p className={`flex items-baseline font-heading font-bold leading-none tracking-[-0.02em] text-rose ${className}`}>
      <span className="text-[0.9em]">U</span>
      <span>$</span>
      <span className="text-[0.9em]">D</span>
      <span className="ml-[0.22em]">{(cents / 100).toFixed(2)}</span>
    </p>
  );
}

function Price({ cents, className = "" }: { cents: number; className?: string }) {
  const d = Math.floor(cents / 100);
  const c = String(cents % 100).padStart(2, "0");
  return (
    <span className={`font-didot font-bold leading-none ${className}`}>
      ${d}
      <sup className="ml-px text-[0.55em] font-bold">{c}</sup>
    </span>
  );
}

function HeartButton({ id }: { id: string }) {
  const [mounted, setMounted] = useState(false);
  const saved = useWishlist((s) => s.ids.includes(id));
  const toggle = useWishlist((s) => s.toggle);
  useEffect(() => setMounted(true), []);
  const on = mounted && saved;
  return (
    <button
      type="button"
      aria-label={on ? "Remove from saved" : "Save for later"}
      aria-pressed={on}
      onClick={() => toggle(id)}
      className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-white/90 text-ink shadow-sm transition hover:bg-white sm:right-3 sm:top-3 sm:h-9 sm:w-9"
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill={on ? "#b03a6a" : "none"} stroke={on ? "#b03a6a" : "currentColor"} strokeWidth="1.8" aria-hidden>
        <path d="M12 21s-7-4.6-9.3-9A5.3 5.3 0 0 1 12 6.2a5.3 5.3 0 0 1 9.3 5.8C19 16.4 12 21 12 21Z" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
