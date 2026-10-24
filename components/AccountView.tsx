"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth, supabaseBrowser } from "@/lib/auth";
import { useWishlist } from "@/lib/wishlist";
import { money, orderNumberLabel } from "@/lib/format";

type Order = { id: string; order_number: number; created_at: string; status: string; total_cents: number; tracking_number: string | null; tracking_url: string | null; order_items: { id: string; name: string; size: string; color: string | null; qty: number }[] };

export default function AccountView() {
  const { user, ready, init, openModal, signOut } = useAuth();
  const saved = useWishlist((s) => s.ids.length);
  const [orders, setOrders] = useState<Order[] | null>(null);

  useEffect(() => init(), [init]);
  useEffect(() => {
    if (!user) return;
    supabaseBrowser()
      .from("orders")
      .select("id, order_number, created_at, status, total_cents, tracking_number, tracking_url, order_items(id, name, size, color, qty)")
      .order("created_at", { ascending: false })
      .then(({ data }) => setOrders((data as Order[]) ?? []));
  }, [user]);

  if (!ready) return <div className="min-h-[50vh]" />;

  if (!user)
    return (
      <div className="container-site py-20 text-center lg:py-28">
        <h1 className="font-heading text-[34px] font-semibold tracking-heading text-rose sm:text-[44px]">My account</h1>
        <p className="mx-auto mt-3 max-w-md font-detail text-[15px] font-medium text-ink/75">Sign in to see your orders, track deliveries and keep your favorites across devices.</p>
        <button type="button" onClick={openModal} className="btn-primary mt-7 rounded-md px-9 py-4 font-detail text-[16px] font-normal uppercase tracking-[0.06em]">
          Sign in / Sign up
        </button>
      </div>
    );

  const first = (user.user_metadata?.name as string | undefined)?.split(" ")[0];

  return (
    <div className="container-site pb-16 pt-8 lg:pb-24 lg:pt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-script text-[24px] leading-[1.6] text-rose sm:text-[30px]">welcome back{first ? `, ${first}` : ""}</p>
          <h1 className="font-heading text-[34px] font-semibold leading-none tracking-heading text-rose sm:text-[44px]">My account</h1>
          <p className="mt-2 font-detail text-[14px] font-medium text-ink/60">{user.email}</p>
        </div>
        <button type="button" onClick={signOut} className="rounded-md border border-ink/20 bg-white px-4 py-2 font-detail text-[13px] font-semibold hover:border-rose hover:text-rose">
          Sign out
        </button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Tile label="Orders" value={orders ? String(orders.length) : "–"} href="#orders" />
        <Tile label="Favorites" value={String(saved)} href="/wishlist" />
        <Tile label="Fit guide" value="Find my size" href="/size-guide" />
      </div>

      <section id="orders" className="mt-12">
        <h2 className="font-heading text-[28px] font-semibold tracking-heading text-rose">Orders</h2>
        {orders === null ? (
          <p className="mt-3 font-detail text-[14px] font-medium text-ink/60">Loading…</p>
        ) : orders.length === 0 ? (
          <div className="mt-4 rounded-2xl bg-petal px-6 py-10 text-center">
            <p className="font-heading text-[22px] font-semibold tracking-heading text-rose">No orders yet.</p>
            <p className="mt-1 font-detail text-[14px] font-medium text-ink/70">Orders placed with {user.email} will show up here.</p>
            <Link href="/" className="btn-primary mt-6 inline-block rounded-md px-8 py-3.5 font-detail text-[15px] font-normal uppercase tracking-[0.06em]">
              Start shopping
            </Link>
          </div>
        ) : (
          <ul className="mt-4 space-y-3">
            {orders.map((o) => (
              <li key={o.id} className="rounded-2xl bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-heading text-[20px] font-semibold tracking-heading text-rose">
                      {orderNumberLabel(o.order_number)}
                      <span className={`ml-2 rounded px-2 py-0.5 font-detail text-[11px] font-semibold uppercase tracking-wide ${o.status === "fulfilled" ? "bg-green-100 text-green-800" : o.status === "paid" ? "bg-petal text-rose" : "bg-ink/10 text-ink/60"}`}>
                        {o.status === "paid" ? "Preparing" : o.status === "fulfilled" ? "Shipped" : o.status}
                      </span>
                    </p>
                    <p className="mt-0.5 font-detail text-[13px] font-medium text-ink/60">{new Date(o.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
                  </div>
                  <p className="font-heading text-[20px] font-bold tracking-heading text-rose">{money(o.total_cents)}</p>
                </div>
                <ul className="mt-3 space-y-1 font-detail text-[14px] font-medium">
                  {o.order_items.map((i) => (
                    <li key={i.id}>
                      {i.qty} × {i.name} <span className="text-ink/60">— {i.color ? `${i.color}, ` : ""}{i.size}</span>
                    </li>
                  ))}
                </ul>
                {o.tracking_number && (
                  <p className="mt-3 font-detail text-[14px] font-medium">
                    Tracking:{" "}
                    {o.tracking_url ? (
                      <a href={o.tracking_url} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-2 hover:text-rose">
                        {o.tracking_number}
                      </a>
                    ) : (
                      <span className="font-semibold">{o.tracking_number}</span>
                    )}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Tile({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <Link href={href} className="rounded-2xl bg-white p-5 shadow-sm transition-transform hover:-translate-y-0.5">
      <p className="font-detail text-[12px] font-semibold uppercase tracking-wide text-ink/55">{label}</p>
      <p className="mt-1 font-heading text-[26px] font-semibold tracking-heading text-rose">{value}</p>
    </Link>
  );
}
