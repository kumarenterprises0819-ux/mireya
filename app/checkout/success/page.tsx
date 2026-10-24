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
    <div className="container-site py-20 lg:py-28">
      <ClearCart />
      <div className="mx-auto max-w-2xl rounded-lg bg-petal px-6 py-14 text-center sm:rounded-2xl">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-rose">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="m5 12 5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h1 className="mt-6 font-heading text-[40px] font-semibold leading-none tracking-heading text-rose sm:text-[56px]">Thank you.</h1>
        <p className="mt-3 font-script text-[24px] leading-[1.8] text-rose sm:text-[30px]">Your order is on its way</p>
        <p className="mx-auto mt-5 max-w-md font-detail text-[16px] font-medium leading-relaxed text-ink/80">
          Your order is confirmed{total ? ` (${money(total)})` : ""}.
          {email ? ` A receipt and tracking details are on their way to ${email}.` : " A receipt is on its way to your inbox."}
        </p>
        <Link href="/" className="btn-primary mt-8 inline-block rounded-md px-9 py-4 font-detail text-[17px] font-normal uppercase tracking-[0.06em]">
          Keep shopping
        </Link>
      </div>
    </div>
  );
}
