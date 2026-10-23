import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { getVariantsForCheckout } from "@/lib/products";

export const runtime = "nodejs";

type Line = { variantId: string; qty: number };

/**
 * Creates a Stripe Checkout session.
 * Prices come from the database, never from the browser, so they can't be tampered with.
 */
export async function POST(req: Request) {
  if (process.env.NEXT_PUBLIC_DEMO === "true") {
    return NextResponse.json({ error: "Checkout is off in demo mode. Connect Supabase and Stripe to enable it." }, { status: 400 });
  }
  try {
    const body = (await req.json()) as { items?: Line[]; email?: string };
    const lines = (body.items ?? []).filter((l) => l.variantId && l.qty > 0 && l.qty <= 10);
    if (lines.length === 0) return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });

    const variants = await getVariantsForCheckout(lines.map((l) => l.variantId));

    const lineItems = [];
    const metaItems: { v: string; q: number }[] = [];
    let subtotal = 0;

    for (const line of lines) {
      const v = variants.find((x) => x.id === line.variantId) as any;
      if (!v || !v.products?.active) {
        return NextResponse.json({ error: "One of the items in your bag is no longer available." }, { status: 400 });
      }
      if (v.stock < line.qty) {
        return NextResponse.json(
          { error: `Only ${v.stock} left of ${v.products.name} in size ${v.size}. Please update your bag.` },
          { status: 400 }
        );
      }
      const p = v.products;
      subtotal += p.price_cents * line.qty;
      metaItems.push({ v: v.id, q: line.qty });
      lineItems.push({
        quantity: line.qty,
        price_data: {
          currency: "usd",
          unit_amount: p.price_cents,
          tax_behavior: "exclusive" as const,
          product_data: {
            name: p.name,
            description: [p.color, `Size ${v.size}`].filter(Boolean).join(" · "),
            images: p.images?.[0] ? [p.images[0]] : undefined,
            metadata: { variant_id: v.id, product_id: p.id },
          },
        },
      });
    }

    const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const shipCents = Number(process.env.SHIPPING_STANDARD_CENTS || 0);
    const freeAt = process.env.FREE_SHIPPING_THRESHOLD_CENTS ? Number(process.env.FREE_SHIPPING_THRESHOLD_CENTS) : null;
    const shippingAmount = freeAt !== null && subtotal >= freeAt ? 0 : shipCents;
    const automaticTax = process.env.STRIPE_AUTOMATIC_TAX === "true";

    const session = await stripe().checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: `${site}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site}/cart`,
      shipping_address_collection: { allowed_countries: ["US"] },
      phone_number_collection: { enabled: true },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            fixed_amount: { amount: shippingAmount, currency: "usd" },
            display_name:
              shippingAmount === 0
                ? "Free standard shipping"
                : process.env.SHIPPING_STANDARD_LABEL || "Standard shipping",
            tax_behavior: "exclusive",
            delivery_estimate: {
              minimum: { unit: "business_day", value: 7 },
              maximum: { unit: "business_day", value: 14 },
            },
          },
        },
      ],
      automatic_tax: { enabled: automaticTax },
      allow_promotion_codes: true,
      customer_email: body.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email) ? body.email : undefined,
      billing_address_collection: "auto",
      // The webhook reads this to know exactly which variants to deduct.
      metadata: { items: JSON.stringify(metaItems) },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("checkout error", err);
    return NextResponse.json({ error: "Checkout could not start. Please try again." }, { status: 500 });
  }
}
