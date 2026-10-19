import Link from "next/link";
import { stripe } from "@/lib/stripe";
import { money } from "@/lib/format";
import ClearCart from "./ClearCart";

export const dynamic = "force-dynamic";

export default async function SuccessPage({ searchParams }: { searchParams: { session_id?: string } }) {
  let email: string | null = null;
  let total: number | null = null;

  if (searchParams.session_id) {
    try {
      const session = await stripe().checkout.sessions.retrieve(searchParams.session_id);
      email = session.customer_details?.email ?? null;
      total = session.amount_total ?? null;
    } catch {
      // Session lookup failed; still show a thank-you. The webhook records the order.
    }
  }

  return (
    <div className="container-site py-24 text-center">
      <ClearCart />
      <h1 className="font-display text-5xl italic tracking-tightest sm:text-6xl">Thank you.</h1>
      <p className="mx-auto mt-5 max-w-md text-ink/75">
        Your order is confirmed{total ? ` (${money(total)})` : ""}.
        {email ? ` A receipt and tracking details are on their way to ${email}.` : " A receipt is on its way to your inbox."}
      </p>
      <Link href="/shop" className="btn-primary mt-10 py-4 px-8 text-base">
        Keep shopping
      </Link>
    </div>
  );
}
