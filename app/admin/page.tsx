import Link from "next/link";
import { supabaseAdmin } from "@/lib/supabase";
import { money, orderNumberLabel, CATEGORY_LABELS } from "@/lib/format";
import type { Order, OrderItem, Product, Variant } from "@/lib/types";

export const dynamic = "force-dynamic";

type OrderRow = Order & { order_items: OrderItem[] };
type ProductRow = Product & { variants: Variant[] };

const STATUS: Record<string, { label: string; cls: string }> = {
  paid: { label: "To ship", cls: "bg-petal text-rose" },
  fulfilled: { label: "Shipped", cls: "bg-green-100 text-green-800" },
  refunded: { label: "Refunded", cls: "bg-ink/10 text-ink/60" },
  cancelled: { label: "Cancelled", cls: "bg-ink/10 text-ink/60" },
};

export default async function AdminDashboard() {
  const sb = supabaseAdmin();
  const [{ data: ordersData }, { data: productsData }] = await Promise.all([
    sb.from("orders").select("*, order_items(*)").order("created_at", { ascending: false }).limit(200),
    sb.from("products").select("*, variants(*)").order("created_at", { ascending: false }),
  ]);
  const orders = (ordersData ?? []) as OrderRow[];
  const products = (productsData ?? []) as ProductRow[];

  const since = Date.now() - 30 * 86400000;
  const recent30 = orders.filter((o) => new Date(o.created_at).getTime() > since && o.status !== "refunded" && o.status !== "cancelled");
  const revenue30 = recent30.reduce((n, o) => n + o.total_cents, 0);
  const toShip = orders.filter((o) => o.status === "paid").length;
  const live = products.filter((p) => p.active).length;
  const newThisWeek = products.filter((p) => Date.now() - new Date(p.created_at).getTime() < 7 * 86400000).length;

  const lowStock = products.filter((p) => p.variants.some((v) => v.stock > 0 && v.stock <= 3)).length;
  const soldOut = products.filter((p) => p.variants.length > 0 && p.variants.every((v) => v.stock === 0)).length;
  const noPhoto = products.filter((p) => !p.images || p.images.length === 0).length;

  const spotlight = products.find((p) => p.featured && p.images?.length) ?? products.find((p) => p.images?.length) ?? products[0];

  return (
    <div>
      <h1 className="font-heading text-[34px] font-semibold leading-none tracking-heading text-rose sm:text-[40px]">Good day, Mireya</h1>
      <p className="mt-2 text-[15px] font-medium text-ink/60">Here&apos;s how the studio is doing. Everything you change here is live within a minute.</p>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_320px]">
        {/* ---------- Left column ---------- */}
        <div className="min-w-0 space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <Stat label="Live products" value={String(live)} note={newThisWeek ? `+${newThisWeek} new this week` : `${products.length - live} hidden`} />
            <Stat label="Orders to ship" value={String(toShip)} note={toShip ? "Waiting for a tracking number" : "All caught up"} href="/admin/orders?status=paid" />
            <Stat label="Revenue (30 days)" value={money(revenue30)} note={`${recent30.length} order${recent30.length === 1 ? "" : "s"}`} />
          </div>

          <Card title="Quick actions">
            <div className="grid gap-3 sm:grid-cols-3">
              <Action href="/admin/products#new" label="Add product" d="M12 5v14M5 12h14" />
              <Action href="/admin/orders?status=paid" label="Ship orders" d="M4 7h16v13H4zM8 7V5a4 4 0 0 1 8 0v2" />
              <Action href="/admin/images" label="Change images" d="M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4" />
            </div>
          </Card>

          <Card title="Recent orders" right={<Link href="/admin/orders" className="text-[13px] font-semibold text-ink/60 underline-offset-2 hover:text-rose hover:underline">View all orders</Link>}>
            {orders.length === 0 ? (
              <div className="rounded-xl bg-porcelain px-6 py-10 text-center">
                <p className="font-heading text-[22px] font-semibold tracking-heading text-rose">No orders yet.</p>
                <p className="mt-1 text-[13px] font-medium text-ink/60">They&apos;ll appear here the moment Stripe confirms a payment.</p>
              </div>
            ) : (
              <div className="-mx-6 overflow-x-auto">
                <table className="w-full min-w-[540px] text-left text-[14px]">
                  <thead>
                    <tr className="bg-porcelain text-[12px] font-semibold uppercase tracking-wide text-ink/55">
                      <th className="px-6 py-3">Customer</th>
                      <th className="px-3 py-3">Items</th>
                      <th className="px-3 py-3">Date</th>
                      <th className="px-3 py-3">Total</th>
                      <th className="px-6 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/10">
                    {orders.slice(0, 6).map((o) => {
                      const name = o.customer_name || o.email;
                      const initials = name.split(/[\s@]+/).slice(0, 2).map((s) => s[0]?.toUpperCase()).join("");
                      const st = STATUS[o.status] ?? { label: o.status, cls: "bg-ink/10" };
                      return (
                        <tr key={o.id} className="font-medium">
                          <td className="px-6 py-3.5">
                            <span className="flex items-center gap-3">
                              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-petal text-[12px] font-bold text-rose">{initials}</span>
                              <span className="truncate">
                                {name}
                                <span className="block text-[12px] text-ink/50">{orderNumberLabel(o.order_number)}</span>
                              </span>
                            </span>
                          </td>
                          <td className="px-3 py-3.5 text-ink/80">
                            {o.order_items.reduce((n, i) => n + i.qty, 0)} · {o.order_items[0]?.name}
                            {o.order_items.length > 1 ? ` +${o.order_items.length - 1}` : ""}
                          </td>
                          <td className="px-3 py-3.5 text-ink/70">{new Date(o.created_at).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })}</td>
                          <td className="px-3 py-3.5 font-semibold">{money(o.total_cents)}</td>
                          <td className="px-6 py-3.5">
                            <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${st.cls}`}>{st.label}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>

        {/* ---------- Right column ---------- */}
        <div className="space-y-6">
          {spotlight && (
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="relative aspect-[4/3] bg-linen">
                {spotlight.images?.[0] && <img src={spotlight.images[0]} alt="" className="h-full w-full object-cover" />}
                <span className="absolute right-3 top-3 rounded-md bg-ink/85 px-2 py-0.5 text-[11px] font-semibold text-white">Spotlight</span>
              </div>
              <div className="p-5">
                <div className="flex flex-wrap gap-1.5">
                  {spotlight.featured && <Pill>Bestseller</Pill>}
                  <Pill>{CATEGORY_LABELS[spotlight.category]}</Pill>
                  {spotlight.color && <Pill>{spotlight.color}</Pill>}
                </div>
                <p className="mt-3 font-heading text-[24px] font-semibold leading-tight tracking-heading text-rose">{spotlight.name}</p>
                <p className="mt-1.5 line-clamp-3 text-[13px] font-medium text-ink/70">{spotlight.description}</p>
                <div className="mt-4 flex items-center justify-between text-[12px] font-semibold">
                  <span className="uppercase tracking-wide text-ink/55">Price</span>
                  <span>{money(spotlight.price_cents)}</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink/10">
                  <div className="h-full rounded-full bg-rose" style={{ width: `${stockPct(spotlight.variants)}%` }} />
                </div>
                <div className="mt-1 flex justify-between text-[10px] font-semibold uppercase tracking-wide text-ink/45">
                  <span>Stock</span>
                  <span>{spotlight.variants.reduce((n, v) => n + v.stock, 0)} units</span>
                </div>
                <Link href="/admin/products" className="mt-5 block rounded-md border border-ink/20 bg-white py-2.5 text-center text-[13px] font-semibold hover:border-rose hover:text-rose">
                  Edit products
                </Link>
              </div>
            </div>
          )}

          <Card title="Inventory health" small>
            <ul className="space-y-3 text-[14px] font-medium">
              <Health label="Low stock (≤3 left)" n={lowStock} href="/admin/products" />
              <Health label="Sold out" n={soldOut} href="/admin/products" />
              <Health label="Missing photos" n={noPhoto} href="/admin/products" />
            </ul>
          </Card>

          <div className="relative overflow-hidden rounded-2xl bg-wine p-5 text-porcelain">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-porcelain/70">Studio tip</p>
            <p className="mt-2 font-heading text-[17px] italic leading-snug tracking-heading">
              &ldquo;Shoot every product on the same #EDE7DA backdrop — the cards blend with the empty slots, and the whole shop reads as one collection.&rdquo;
            </p>
            <span className="absolute -right-4 -top-4 font-script text-[72px] leading-none text-porcelain/10">m</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function stockPct(vs: Variant[]) {
  if (vs.length === 0) return 0;
  const total = vs.reduce((n, v) => n + v.stock, 0);
  return Math.min(100, Math.round((total / (vs.length * 12)) * 100));
}

function Stat({ label, value, note, href }: { label: string; value: string; note: string; href?: string }) {
  const inner = (
    <>
      <p className="text-[13px] font-semibold text-ink/60">{label}</p>
      <p className="mt-2 font-heading text-[40px] font-semibold leading-none tracking-heading text-rose">{value}</p>
      <p className="mt-3 text-[12px] font-medium text-ink/55">{note}</p>
      <span className="pointer-events-none absolute -bottom-3 -right-2 font-script text-[64px] leading-none text-rose/[0.07]">m</span>
    </>
  );
  const cls = "relative block overflow-hidden rounded-2xl bg-white p-5 shadow-sm";
  return href ? <Link href={href} className={`${cls} transition-transform hover:-translate-y-0.5`}>{inner}</Link> : <div className={cls}>{inner}</div>;
}

function Card({ title, right, small, children }: { title: string; right?: React.ReactNode; small?: boolean; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className={`font-heading font-semibold tracking-heading text-rose ${small ? "text-[20px]" : "text-[26px]"}`}>{title}</h2>
        {right}
      </div>
      {children}
    </section>
  );
}

function Action({ href, label, d }: { href: string; label: string; d: string }) {
  return (
    <Link href={href} className="flex flex-col items-center gap-3 rounded-xl border border-ink/10 bg-white px-4 py-6 text-[14px] font-semibold transition-colors hover:border-rose hover:bg-porcelain">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-petal text-rose">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d={d} />
        </svg>
      </span>
      {label}
    </Link>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return <span className="rounded-md bg-petal px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-rose">{children}</span>;
}

function Health({ label, n, href }: { label: string; n: number; href: string }) {
  return (
    <li>
      <Link href={href} className="flex items-center justify-between gap-3 hover:text-rose">
        <span className="flex items-center gap-2.5">
          <span className={`h-2 w-2 rounded-full ${n > 0 ? "bg-rose" : "bg-green-500"}`} />
          {label}
        </span>
        <span className="font-semibold">{String(n).padStart(2, "0")}</span>
      </Link>
    </li>
  );
}
