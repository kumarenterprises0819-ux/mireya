import { Resend } from "resend";
import { money, orderNumberLabel } from "./format";

type EmailOrder = {
  id: string;
  order_number: number;
  email: string;
  customer_name: string | null;
  shipping_address: any;
  subtotal_cents: number;
  shipping_cents: number;
  tax_cents: number;
  total_cents: number;
};
type EmailItem = { name: string; size: string; color: string | null; qty: number; unit_cents: number };

function addressLines(a: any) {
  if (!a) return "";
  return [a.line1, a.line2, `${a.city ?? ""}, ${a.state ?? ""} ${a.postal_code ?? ""}`, a.country]
    .filter(Boolean)
    .join("<br>");
}

function itemRows(items: EmailItem[]) {
  return items
    .map(
      (i) =>
        `<tr><td style="padding:8px 0">${i.name}<br><span style="color:#777;font-size:13px">${
          i.color ? i.color + " · " : ""
        }Size ${i.size} × ${i.qty}</span></td><td style="padding:8px 0;text-align:right">${money(i.unit_cents * i.qty)}</td></tr>`
    )
    .join("");
}

export async function sendOrderEmails({ order, items }: { order: EmailOrder; items: EmailItem[] }) {
  if (!process.env.RESEND_API_KEY) return;
  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = process.env.EMAIL_FROM || "Mireya <onboarding@resend.dev>";
  const site = process.env.NEXT_PUBLIC_SITE_URL || "";
  const num = orderNumberLabel(order.order_number);

  const html = `
  <div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;padding:32px 20px;color:#1c1017">
    <p style="font-size:30px;font-style:italic;margin:0">Mireya</p>
    <h1 style="font-size:24px;font-weight:normal;margin:24px 0 8px">Thank you${order.customer_name ? ", " + order.customer_name.split(" ")[0] : ""}.</h1>
    <p style="font-family:Helvetica,Arial,sans-serif;font-size:15px;line-height:1.5">Your order ${num} is confirmed. We'll email you again with tracking once it ships, usually within 2 business days.</p>
    <table style="width:100%;font-family:Helvetica,Arial,sans-serif;font-size:15px;border-top:1px solid #eee;margin-top:16px">
      ${itemRows(items)}
      <tr><td style="padding:8px 0;border-top:1px solid #eee;color:#777">Subtotal</td><td style="padding:8px 0;border-top:1px solid #eee;text-align:right">${money(order.subtotal_cents)}</td></tr>
      <tr><td style="padding:4px 0;color:#777">Shipping</td><td style="padding:4px 0;text-align:right">${money(order.shipping_cents)}</td></tr>
      ${order.tax_cents ? `<tr><td style="padding:4px 0;color:#777">Tax</td><td style="padding:4px 0;text-align:right">${money(order.tax_cents)}</td></tr>` : ""}
      <tr><td style="padding:8px 0;font-weight:bold">Total</td><td style="padding:8px 0;text-align:right;font-weight:bold">${money(order.total_cents)}</td></tr>
    </table>
    <p style="font-family:Helvetica,Arial,sans-serif;font-size:14px;color:#555;margin-top:24px">Shipping to:<br>${addressLines(order.shipping_address)}</p>
    <p style="font-family:Helvetica,Arial,sans-serif;font-size:13px;color:#999;margin-top:32px">Questions? Just reply to this email. <a href="${site}/policies/shipping-returns" style="color:#999">Shipping and returns</a></p>
  </div>`;

  await resend.emails.send({
    from,
    to: order.email,
    subject: `Your Mireya order ${num} is confirmed`,
    html,
  });

  if (process.env.EMAIL_NOTIFY) {
    await resend.emails.send({
      from,
      to: process.env.EMAIL_NOTIFY,
      subject: `New order ${num} — ${money(order.total_cents)}`,
      html: `<p style="font-family:Helvetica,Arial,sans-serif">New order from ${order.customer_name ?? order.email}.</p>
             <p style="font-family:Helvetica,Arial,sans-serif"><a href="${site}/admin/orders">Open in admin</a></p>${html}`,
    });
  }
}

export async function sendShippedEmail({
  order,
  tracking,
}: {
  order: { order_number: number; email: string; customer_name: string | null; tracking_number: string | null; tracking_url: string | null };
  tracking: { number: string; url: string | null };
}) {
  if (!process.env.RESEND_API_KEY) return;
  const resend = new Resend(process.env.RESEND_API_KEY);
  const num = orderNumberLabel(order.order_number);
  await resend.emails.send({
    from: process.env.EMAIL_FROM || "Mireya <onboarding@resend.dev>",
    to: order.email,
    subject: `Your Mireya order ${num} has shipped`,
    html: `<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;padding:32px 20px;color:#1c1017">
      <p style="font-size:30px;font-style:italic;margin:0">Mireya</p>
      <h1 style="font-size:24px;font-weight:normal;margin:24px 0 8px">It's on the way.</h1>
      <p style="font-family:Helvetica,Arial,sans-serif;font-size:15px;line-height:1.5">Order ${num} has shipped. Tracking number: <strong>${tracking.number}</strong>${
        tracking.url ? ` — <a href="${tracking.url}">track your package</a>` : ""
      }.</p>
    </div>`,
  });
}
