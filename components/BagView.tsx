"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProductImage from "./ProductImage";
import ProductCard from "./ProductCard";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/format";
import type { Product } from "@/lib/types";

const FREE_SHIP = Number(process.env.NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD_CENTS || 7500);
const SHIP = Number(process.env.NEXT_PUBLIC_SHIPPING_STANDARD_CENTS || 695);

export default function BagView({ recommended }: { recommended: Product[] }) {
  const { items, setQty, remove } = useCart();
  const [mounted, setMounted] = useState(false);
  const [promo, setPromo] = useState("");
  useEffect(() => setMounted(true), []);

  const count = items.reduce((n, i) => n + i.qty, 0);
  const subtotalFull = items.reduce((n, i) => n + i.qty * (i.compareAtCents && i.compareAtCents > i.priceCents ? i.compareAtCents : i.priceCents), 0);
  const subtotal = items.reduce((n, i) => n + i.qty * i.priceCents, 0);
  const discounts = subtotalFull - subtotal;
  const shipping = subtotal >= FREE_SHIP ? 0 : SHIP;
  const total = subtotal + shipping;

  if (!mounted) return <div className="container-site min-h-[50vh]" />;

  return (
    <div className="container-site pb-16 pt-8 lg:pb-24 lg:pt-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_400px] lg:gap-10">
        {/* Left: items */}
        <div>
          <h1 className="font-heading text-[30px] font-semibold tracking-heading text-rose sm:text-[36px]">
            Shopping Bag <span className="font-medium text-ink/60">({count} {count === 1 ? "item" : "items"})</span>
          </h1>

          {items.length === 0 ? (
            <div className="mt-6 rounded-lg bg-petal px-6 py-14 text-center sm:rounded-2xl">
              <p className="font-heading text-[28px] font-semibold tracking-heading text-rose">Your bag is empty.</p>
              <p className="mt-2 font-detail text-[15px] font-medium text-ink/70">Let&apos;s fix that.</p>
              <Link href="/" className="btn-primary mt-7 inline-block rounded-md px-8 py-3.5 font-detail text-[15px] font-normal uppercase tracking-[0.06em]">
                Start shopping
              </Link>
            </div>
          ) : (
            <div className="mt-6 rounded-lg bg-white p-5 shadow-sm sm:rounded-2xl sm:p-6">
              {discounts > 0 && (
                <div className="border-b border-ink/15 pb-4 font-detail">
                  <p className="text-[17px] font-semibold text-rose">Sale prices applied</p>
                  <p className="mt-0.5 text-[13px] font-medium text-ink/70">✓ You&apos;re saving {money(discounts)} on this order.</p>
                </div>
              )}
              <ul className="divide-y divide-ink/10">
                {items.map((i) => {
                  const strike = i.compareAtCents && i.compareAtCents > i.priceCents ? i.compareAtCents * i.qty : null;
                  return (
                    <li key={i.variantId} className="flex gap-4 py-6 sm:gap-6">
                      <Link href={`/product/${i.slug}`} className="w-28 shrink-0 sm:w-40">
                        <ProductImage src={i.image} alt={i.name} sizes="160px" className="!rounded-md" />
                      </Link>
                      <div className="flex flex-1 flex-col font-detail">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <Link href={`/product/${i.slug}`} className="font-heading text-[18px] font-semibold leading-tight tracking-heading text-rose hover:text-rose-deep sm:text-[20px]">
                              {i.name}
                            </Link>
                            <p className="mt-1 text-[14px] font-medium text-ink/70">
                              {i.color ? `${i.color} · ` : ""}
                              {i.size}
                            </p>
                          </div>
                          <button type="button" onClick={() => remove(i.variantId)} aria-label="Remove" className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink/60 hover:bg-petal hover:text-rose">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                            </svg>
                          </button>
                        </div>
                        <div className="mt-auto flex items-end justify-between pt-4">
                          <div className="inline-flex items-center rounded-md border border-ink/25">
                            <button type="button" aria-label="Decrease quantity" onClick={() => setQty(i.variantId, i.qty - 1)} className="px-3 py-1.5 text-[18px] leading-none hover:text-rose">
                              −
                            </button>
                            <span className="min-w-[2.5ch] text-center text-[15px] font-semibold">{i.qty}</span>
                            <button type="button" aria-label="Increase quantity" onClick={() => setQty(i.variantId, i.qty + 1)} className="px-3 py-1.5 text-[18px] leading-none hover:text-rose">
                              +
                            </button>
                          </div>
                          <div className="text-right">
                            {strike && <p className="text-[13px] font-medium text-ink/45 line-through">{money(strike)}</p>}
                            <p className="text-[17px] font-semibold text-rose">{money(i.priceCents * i.qty)}</p>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* Right: summary */}
        {items.length > 0 && (
          <aside className="space-y-5 lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-lg bg-white p-6 shadow-sm sm:rounded-2xl">
              <p className="font-heading text-[26px] font-semibold tracking-heading text-rose">Order Summary</p>
              <dl className="mt-4 space-y-2 font-detail text-[15px] font-medium">
                <Row label={`Subtotal (${count} ${count === 1 ? "item" : "items"})`} value={money(subtotalFull)} bold />
                {discounts > 0 && <Row label="Discounts" value={`-${money(discounts)}`} className="text-rose" />}
                <Row label="Shipping" value={shipping === 0 ? "FREE" : money(shipping)} className={shipping === 0 ? "text-rose" : ""} />
                <Row label="Sales tax" value="Calculated at checkout" muted />
              </dl>
              {shipping > 0 && <p className="mt-3 font-detail text-[13px] font-medium text-ink/65">Add {money(FREE_SHIP - subtotal)} more for free shipping.</p>}
              <div className="mt-4 flex items-baseline justify-between border-t border-ink/15 pt-4">
                <span className="font-heading text-[22px] font-semibold tracking-heading">Order Total (USD)</span>
                <span className="font-heading text-[26px] font-bold tracking-heading text-rose">{money(total)}</span>
              </div>
              <Link href="/checkout" className="btn-primary mt-5 block w-full rounded-md py-4 text-center font-detail text-[15px] font-normal uppercase tracking-[0.06em]">
                Continue to checkout
              </Link>
              <p className="mt-3 text-center font-detail text-[12px] font-medium text-ink/55">
                Secure payment by Stripe · Apple Pay &amp; Google Pay accepted.{" "}
                <Link href="/feedback" className="underline underline-offset-2 hover:text-rose">
                  Issues? Let us know
                </Link>
              </p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm sm:rounded-2xl">
              <p className="font-detail text-[15px] font-semibold">Promo code</p>
              <div className="mt-2 flex gap-2">
                <input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Promo code" className="input flex-1 rounded-md" />
                <Link href="/checkout" className="rounded-md bg-ink px-5 py-2.5 font-detail text-[14px] font-normal uppercase tracking-[0.06em] text-white hover:bg-wine">
                  Add
                </Link>
              </div>
              <p className="mt-2 font-detail text-[12px] font-medium text-ink/55">Codes are applied on the secure checkout page.</p>
            </div>
          </aside>
        )}
      </div>

      {recommended.length > 0 && (
        <section className="mt-14 rounded-lg bg-white p-5 shadow-sm sm:rounded-2xl sm:p-8 lg:mt-16">
          <h2 className="section-title text-center">Customers also bought these</h2>
          <div className="-mx-5 mt-8 flex gap-3 overflow-x-auto px-5 pb-2 snap-x scroll-pl-5 sm:-mx-8 sm:px-8 sm:scroll-pl-8 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible">
            {recommended.map((p) => (
              <div key={p.id} className="w-[60vw] shrink-0 snap-start sm:w-[32vw] lg:w-auto">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Row({ label, value, bold, muted, className = "" }: { label: string; value: string; bold?: boolean; muted?: boolean; className?: string }) {
  return (
    <div className={`flex justify-between ${className}`}>
      <dt className={bold ? "font-semibold" : ""}>{label}</dt>
      <dd className={`${bold ? "font-semibold" : ""} ${muted ? "text-ink/55" : ""}`}>{value}</dd>
    </div>
  );
}
