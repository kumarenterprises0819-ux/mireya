import { supabaseAdmin } from "@/lib/supabase";
import { money, orderNumberLabel } from "@/lib/format";
import { markFulfilled, setOrderStatus } from "../actions";
import type { Order, OrderItem } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function OrdersPage({ searchParams }: { searchParams: { status?: string } }) {
  const sb = supabaseAdmin();
  let q = sb.from("orders").select("*, order_items(*)").order("created_at", { ascending: false }).limit(200);
  if (searchParams.status) q = q.eq("status", searchParams.status);
  const { data, error } = await q;
  if (error) return <p className="text-rose-deep">Could not load orders: {error.message}</p>;
  const orders = (data ?? []) as (Order & { order_items: OrderItem[]; phone?: string | null })[];

  const revenue = orders.filter((o) => o.status !== "refunded" && o.status !== "cancelled").reduce((n, o) => n + o.total_cents, 0);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl">Orders</h1>
          <p className="mt-1 text-ink/60">
            {orders.length} shown · {money(revenue)} total
          </p>
        </div>
        <div className="flex gap-2 text-[14px]">
          {[
            ["", "All"],
            ["paid", "To ship"],
            ["fulfilled", "Shipped"],
            ["refunded", "Refunded"],
          ].map(([s, label]) => (
            <a
              key={s}
              href={s ? `/admin/orders?status=${s}` : "/admin/orders"}
              className={`rounded-full border px-3 py-1.5 ${
                (searchParams.status ?? "") === s ? "border-ink bg-ink text-white" : "border-ink/20"
              }`}
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      {orders.length === 0 && <p className="mt-10 text-ink/60">No orders yet.</p>}

      <ul className="mt-8 space-y-4">
        {orders.map((o) => {
          const a = o.shipping_address as any;
          return (
            <li key={o.id} className="rounded-2xl border border-ink/10 p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-lg font-medium">
                    {orderNumberLabel(o.order_number)}{" "}
                    <span
                      className={`ml-2 rounded-full px-2.5 py-0.5 text-[12px] ${
                        o.status === "paid"
                          ? "bg-rose/15 text-rose-deep"
                          : o.status === "fulfilled"
                          ? "bg-green-100 text-green-800"
                          : "bg-ink/10"
                      }`}
                    >
                      {o.status === "paid" ? "to ship" : o.status}
                    </span>
                  </p>
                  <p className="text-[14px] text-ink/60">
                    {new Date(o.created_at).toLocaleString("en-US")} · {o.email}
                    {o.phone ? ` · ${o.phone}` : ""}
                  </p>
                </div>
                <p className="text-lg">{money(o.total_cents)}</p>
              </div>

              <div className="mt-4 grid gap-6 md:grid-cols-[1fr_1fr_1.2fr] text-[14px]">
                <div>
                  <p className="text-ink/50">Items</p>
                  <ul className="mt-1 space-y-1">
                    {o.order_items.map((i) => (
                      <li key={i.id}>
                        {i.qty} × {i.name} — {i.color ? `${i.color}, ` : ""}size {i.size}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-ink/50">Ship to</p>
                  <p className="mt-1 whitespace-pre-line">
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
                      <input name="tracking" placeholder="Tracking number" className="input py-2" />
                      <input name="tracking_url" placeholder="Tracking link (optional)" className="input py-2" />
                      <button className="btn-primary py-2 text-[14px]">Mark shipped and email customer</button>
                    </form>
                  ) : (
                    <div>
                      {o.tracking_number && (
                        <p>
                          Tracking:{" "}
                          {o.tracking_url ? (
                            <a href={o.tracking_url} className="underline" target="_blank" rel="noreferrer">
                              {o.tracking_number}
                            </a>
                          ) : (
                            o.tracking_number
                          )}
                        </p>
                      )}
                      <form action={setOrderStatus} className="mt-2 flex gap-2">
                        <input type="hidden" name="id" value={o.id} />
                        <select name="status" defaultValue={o.status} className="input py-2">
                          <option value="paid">to ship</option>
                          <option value="fulfilled">fulfilled</option>
                          <option value="refunded">refunded</option>
                          <option value="cancelled">cancelled</option>
                        </select>
                        <button className="btn-outline py-2 text-[14px]">Update</button>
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
