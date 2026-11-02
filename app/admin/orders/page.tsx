import { supabaseAdmin } from "@/lib/supabase";
import { money, orderNumberLabel } from "@/lib/format";
import { markFulfilled, setOrderStatus } from "../actions";
import type { Order, OrderItem } from "@/lib/types";

export const dynamic = "force-dynamic";

const field = "w-full rounded-md border border-ink/15 bg-white px-3.5 py-2 text-[14px] font-medium placeholder:text-ink/35 focus:border-rose focus:outline-none";

export default async function OrdersPage({ searchParams }: { searchParams: { status?: string } }) {
  const sb = supabaseAdmin();
  let q = sb.from("orders").select("*, order_items(*)").order("created_at", { ascending: false }).limit(200);
  if (searchParams.status) q = q.eq("status", searchParams.status);
  const { data, error } = await q;
  if (error) return <p className="font-semibold text-rose">Could not load orders: {error.message}</p>;
  const orders = (data ?? []) as (Order & { order_items: OrderItem[]; phone?: string | null })[];

  const revenue = orders.filter((o) => o.status !== "refunded" && o.status !== "cancelled").reduce((n, o) => n + o.total_cents, 0);
  const toShip = orders.filter((o) => o.status === "paid").length;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-[34px] font-semibold leading-none tracking-heading text-rose">Orders</h1>
          <p className="mt-1 text-[14px] font-medium text-ink/60">
            {orders.length} shown · {money(revenue)} total{toShip ? ` · ${toShip} to ship` : ""}
          </p>
        </div>
        <div className="flex gap-2">
          {[
            ["", "All"],
            ["paid", "To ship"],
            ["fulfilled", "Shipped"],
            ["refunded", "Refunded"],
          ].map(([s, label]) => (
            <a
              key={s}
              href={s ? `/admin/orders?status=${s}` : "/admin/orders"}
              className={`rounded-md border px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                (searchParams.status ?? "") === s ? "border-ink bg-ink text-white" : "border-ink/20 bg-white hover:border-rose hover:text-rose"
              }`}
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      {orders.length === 0 && (
        <div className="mt-8 rounded-2xl bg-white px-6 py-14 text-center shadow-sm">
          <p className="font-heading text-[26px] font-semibold tracking-heading text-rose">No orders yet.</p>
          <p className="mt-1 text-[14px] font-medium text-ink/60">Orders appear here the moment Stripe confirms a payment.</p>
        </div>
      )}

      <ul className="mt-8 space-y-4">
        {orders.map((o) => {
          const a = o.shipping_address as any;
          return (
            <li key={o.id} className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="flex items-center gap-2 font-heading text-[22px] font-semibold tracking-heading text-rose">
                    {orderNumberLabel(o.order_number)}
                    <span
                      className={`rounded px-2 py-0.5 font-detail text-[11px] font-semibold uppercase tracking-wide ${
                        o.status === "paid" ? "bg-rose text-white" : o.status === "fulfilled" ? "bg-green-100 text-green-800" : "bg-ink/10 text-ink/60"
                      }`}
                    >
                      {o.status === "paid" ? "to ship" : o.status}
                    </span>
                  </p>
                  <p className="mt-0.5 text-[13px] font-medium text-ink/60">
                    {new Date(o.created_at).toLocaleString("en-US")} · {o.email}
                    {o.phone ? ` · ${o.phone}` : ""}
                  </p>
                </div>
                <p className="font-heading text-[24px] font-bold tracking-heading text-rose">{money(o.total_cents)}</p>
              </div>

              <div className="mt-4 grid gap-6 text-[14px] font-medium md:grid-cols-[1fr_1fr_1.2fr]">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-wide text-ink/50">Items</p>
                  <ul className="mt-1.5 space-y-1">
                    {o.order_items.map((i) => (
                      <li key={i.id}>
                        {i.qty} × {i.name} <span className="text-ink/60">— {i.color ? `${i.color}, ` : ""}size {i.size}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-wide text-ink/50">Ship to</p>
                  <p className="mt-1.5 whitespace-pre-line">
                    {o.customer_name}
                    {"\n"}
                    {a?.line1}
                    {a?.line2 ? `\n${a.line2}` : ""}
                    {"\n"}
                    {a?.city}, {a?.state} {a?.postal_code}
                  </p>
                </div>
                <div>
                  {o.status === "paid" ? (
                    <form action={markFulfilled} className="space-y-2">
                      <input type="hidden" name="id" value={o.id} />
                      <input name="tracking" placeholder="Tracking number" className={field} />
                      <input name="tracking_url" placeholder="Tracking link (optional)" className={field} />
                      <button className="w-full rounded-md bg-ink py-2.5 font-display text-[14px] font-medium uppercase tracking-brand text-white hover:bg-wine">Mark shipped &amp; email customer</button>
                    </form>
                  ) : (
                    <div>
                      {o.tracking_number && (
                        <p>
                          Tracking:{" "}
                          {o.tracking_url ? (
                            <a href={o.tracking_url} className="underline hover:text-rose" target="_blank" rel="noreferrer">
                              {o.tracking_number}
                            </a>
                          ) : (
                            o.tracking_number
                          )}
                        </p>
                      )}
                      <form action={setOrderStatus} className="mt-2 flex gap-2">
                        <input type="hidden" name="id" value={o.id} />
                        <select name="status" defaultValue={o.status} className={field}>
                          <option value="paid">to ship</option>
                          <option value="fulfilled">fulfilled</option>
                          <option value="refunded">refunded</option>
                          <option value="cancelled">cancelled</option>
                        </select>
                        <button className="shrink-0 rounded-md border border-ink/20 bg-white px-4 text-[13px] font-semibold hover:border-rose hover:text-rose">Update</button>
                      </form>
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
