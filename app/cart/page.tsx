"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/format";

const FREE_SHIP = Number(process.env.NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD_CENTS || 7500);

export default function CartPage() {
  const { items, setQty, remove } = useCart();
  const subtotal = items.reduce((n, i) => n + i.qty * i.priceCents, 0);
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => setMounted(true), []);

  async function checkout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: items.map((i) => ({ variantId: i.variantId, qty: i.qty })) }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "Checkout could not start.");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout could not start.");
      setLoading(false);
    }
  }

  if (!mounted) return <div className="container-site py-16" />;

  if (items.length === 0) {
    return (
      <div className="container-site py-24 text-center">
        <h1 className="font-display text-5xl tracking-tightest">Your bag is empty.</h1>
        <p className="mt-4 text-ink/70">Let&apos;s fix that.</p>
        <Link href="/shop" className="btn-primary mt-8 py-4 px-8 text-base">
          Shop the collection
        </Link>
      </div>
    );
  }

  const toFree = FREE_SHIP - subtotal;

  return (
    <div className="container-site py-12">
      <h1 className="font-display text-5xl tracking-tightest">Your bag</h1>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.4fr_0.6fr]">
        <ul className="divide-y divide-ink/10">
          {items.map((i) => (
            <li key={i.variantId} className="flex gap-5 py-6">
              <div className="w-24 shrink-0 sm:w-32">
                <ProductImage src={i.image} alt={i.name} sizes="128px" />
              </div>
              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-4">
                  <div>
                    <Link href={`/product/${i.slug}`} className="text-[16px] hover:text-rose">
                      {i.name}
                    </Link>
                    <p className="text-[14px] text-ink/60">
                      {i.color ? `${i.color} · ` : ""}Size {i.size}
                    </p>
                  </div>
                  <p className="text-[16px]">{money(i.priceCents * i.qty)}</p>
                </div>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <div className="inline-flex items-center rounded-full border border-ink/20">
                    <button
                      aria-label="Decrease quantity"
                      className="px-3 py-1.5 text-lg"
                      onClick={() => setQty(i.variantId, i.qty - 1)}
                    >
                      −
                    </button>
                    <span className="min-w-[2ch] text-center text-[15px]">{i.qty}</span>
                    <button
                      aria-label="Increase quantity"
                      className="px-3 py-1.5 text-lg"
                      onClick={() => setQty(i.variantId, i.qty + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="text-[14px] text-ink/60 underline underline-offset-4 hover:text-rose"
                    onClick={() => remove(i.variantId)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-[1.5rem] bg-petal p-6 lg:sticky lg:top-28">
          <div className="flex justify-between text-[16px]">
            <span>Subtotal</span>
            <span>{money(subtotal)}</span>
          </div>
          <p className="mt-2 text-[14px] text-ink/65">
            {toFree > 0 ? `Add ${money(toFree)} more for free shipping.` : "You've unlocked free standard shipping."}
          </p>
          <p className="mt-1 text-[14px] text-ink/65">Shipping and tax are calculated at checkout.</p>
          <button onClick={checkout} disabled={loading} className="btn-rose mt-6 w-full py-4 text-base">
            {loading ? "Opening secure checkout…" : "Check out"}
          </button>
          {error && <p className="mt-3 text-[14px] text-rose-deep">{error}</p>}
          <p className="mt-4 text-center text-[13px] text-ink/55">
            Payments are processed securely by Stripe. Apple Pay and Google Pay accepted.
          </p>
        </aside>
      </div>
    </div>
  );
}
