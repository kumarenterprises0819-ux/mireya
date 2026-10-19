import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase";
import { sendOrderEmails } from "@/lib/email";

export const runtime = "nodejs";

/**
 * Stripe calls this URL after every payment.
 * This is where orders are saved and stock is reduced — not on the thank-you page.
 */
export async function POST(req: Request) {
  const sig = req.headers.get("stripe-signature");
  const raw = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(raw, sig!, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err) {
    console.error("Webhook signature failed", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    if (session.payment_status === "paid") {
      try {
        await recordOrder(session);
      } catch (err) {
        console.error("recordOrder failed", err);
        // Return 500 so Stripe retries later.
        return NextResponse.json({ error: "Could not record order" }, { status: 500 });
      }
    }
  }

  return NextResponse.json({ received: true });
}

async function recordOrder(session: Stripe.Checkout.Session) {
  const sb = supabaseAdmin();

  // Idempotent: Stripe may deliver the same event twice.
  const { data: existing } = await sb.from("orders").select("id").eq("stripe_session_id", session.id).maybeSingle();
  if (existing) return;

  const items: { v: string; q: number }[] = JSON.parse(session.metadata?.items || "[]");
  const { data: variants } = await sb
    .from("variants")
    .select("id, size, stock, product_id, products(name, color, price_cents)")
    .in("id", items.map((i) => i.v));

  const shipping = (session as any).shipping_details ?? session.customer_details;
  const address = shipping?.address ?? null;

  const { data: order, error } = await sb
    .from("orders")
    .insert({
      stripe_session_id: session.id,
      stripe_payment_intent: typeof session.payment_intent === "string" ? session.payment_intent : null,
      email: session.customer_details?.email ?? "",
      customer_name: shipping?.name ?? session.customer_details?.name ?? null,
      phone: session.customer_details?.phone ?? null,
      shipping_address: address,
      subtotal_cents: session.amount_subtotal ?? 0,
      shipping_cents: session.shipping_cost?.amount_total ?? 0,
      tax_cents: session.total_details?.amount_tax ?? 0,
      discount_cents: session.total_details?.amount_discount ?? 0,
      total_cents: session.amount_total ?? 0,
      status: "paid",
    })
    .select()
    .single();
  if (error) throw error;

  const orderItems = items.map((i) => {
    const v = (variants ?? []).find((x) => x.id === i.v) as any;
    return {
      order_id: order.id,
      product_id: v?.product_id ?? null,
      variant_id: v?.id ?? null,
      name: v?.products?.name ?? "Item",
      size: v?.size ?? "",
      color: v?.products?.color ?? null,
      qty: i.q,
      unit_cents: v?.products?.price_cents ?? 0,
    };
  });
  const { error: itemErr } = await sb.from("order_items").insert(orderItems);
  if (itemErr) throw itemErr;

  // Reduce stock (never below zero).
  for (const i of items) {
    await sb.rpc("decrement_stock", { p_variant_id: i.v, p_qty: i.q });
  }

  try {
    await sendOrderEmails({ order, items: orderItems });
  } catch (err) {
    console.error("Order email failed", err); // don't fail the webhook over email
  }
}
