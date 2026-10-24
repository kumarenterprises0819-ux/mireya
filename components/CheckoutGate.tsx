"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import Logo from "./Logo";
import { useAuth } from "@/lib/auth";

/** New customer → straight to secure checkout. Returning customer → email first (pre-fills checkout). */
export default function CheckoutGate() {
  const items = useCart((s) => s.items);
  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState("");
  const { user, init } = useAuth();
  useEffect(() => init(), [init]);
  useEffect(() => {
    if (user?.email && !email) setEmail(user.email);
  }, [user, email]);
  const [loading, setLoading] = useState<"new" | "returning" | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => setMounted(true), []);

  async function start(kind: "new" | "returning") {
    if (kind === "returning" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Enter a valid email.");
    setLoading(kind);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: items.map((i) => ({ variantId: i.variantId, qty: i.qty })), email: kind === "returning" ? email.trim() : undefined }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "Checkout could not start.");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout could not start.");
      setLoading(null);
    }
  }

  return (
    <div className="min-h-screen bg-porcelain">
      <div className="container-site relative flex h-20 items-center">
        <Link href="/cart" className="flex items-center gap-1 font-detail text-[15px] font-semibold underline-offset-2 hover:text-rose hover:underline">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="m15 6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Shopping bag
        </Link>
        <Link href="/" aria-label="Mireya home" className="absolute left-1/2 -translate-x-1/2 text-rose">
          <Logo className="h-10 w-auto" />
        </Link>
      </div>

      {mounted && items.length === 0 ? (
        <div className="container-site py-24 text-center">
          <p className="font-heading text-[28px] font-semibold tracking-heading text-rose">Your bag is empty.</p>
          <Link href="/" className="btn-primary mt-6 inline-block rounded-md px-8 py-3.5 font-detail text-[15px] font-normal uppercase tracking-[0.06em]">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="container-site grid gap-12 py-12 lg:grid-cols-2 lg:gap-0 lg:py-20">
          <div className="lg:border-r lg:border-ink/15 lg:pr-20">
            <h1 className="font-heading text-[28px] font-semibold tracking-heading text-rose">New customer</h1>
            <p className="mt-2 font-detail text-[15px] font-medium text-ink/75">Check out as a guest. Your receipt and tracking are sent by email.</p>
            <button type="button" onClick={() => start("new")} disabled={loading !== null} className="btn-primary mt-6 w-full rounded-md py-4 font-detail text-[15px] font-normal uppercase tracking-[0.06em] disabled:opacity-60">
              {loading === "new" ? "Opening secure checkout…" : "Continue to checkout"}
            </button>
          </div>
          <div className="lg:pl-20">
            <h2 className="font-heading text-[28px] font-semibold tracking-heading text-rose">Returning customer</h2>
            <p className="mt-2 font-detail text-[15px] font-medium text-ink/75">Enter your email for a faster checkout.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                start("returning");
              }}
              className="mt-6"
            >
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email *" className="input w-full rounded-md py-3.5" />
              <button type="submit" disabled={loading !== null} className="btn-primary mt-3 w-full rounded-md py-4 font-detail text-[15px] font-normal uppercase tracking-[0.06em] disabled:opacity-60">
                {loading === "returning" ? "Opening secure checkout…" : "Continue"}
              </button>
            </form>
            <p className="mt-4 flex items-center gap-2 font-detail text-[13px] font-medium text-ink/60">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              Payments are processed securely by Stripe. Apple Pay and Google Pay available.
            </p>
          </div>
          {error && <p className="font-detail text-[14px] font-semibold text-rose lg:col-span-2">{error}</p>}
        </div>
      )}
    </div>
  );
}
