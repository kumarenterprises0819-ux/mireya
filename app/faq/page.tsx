import Link from "next/link";
import Accordion from "@/components/Accordion";
import { faqIntro, faqGroups } from "@/lib/faq";

export const metadata = { title: "FAQs", description: faqIntro.sub };

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function FaqPage() {
  return (
    <div className="container-site pb-16 pt-12 lg:pb-24 lg:pt-20">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-heading text-[38px] font-semibold leading-[1.05] tracking-heading text-rose sm:text-[56px]">{faqIntro.title}</h1>
        <p className="mt-4 font-detail text-[16px] font-medium leading-relaxed text-ink/80 sm:text-[17px]">{faqIntro.sub}</p>
      </div>

      {/* Jump links */}
      <div className="mt-8 flex flex-wrap justify-center gap-2 lg:mt-10">
        {faqGroups.map((g) => (
          <a key={g.title} href={`#${slug(g.title)}`} className="rounded-md bg-petal px-3.5 py-2 font-detail text-[14px] font-semibold text-ink hover:bg-rose hover:text-white">
            {g.title}
          </a>
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-4xl space-y-12 lg:mt-16">
        {faqGroups.map((g) => (
          <section key={g.title} id={slug(g.title)} className="scroll-mt-40">
            <h2 className="mb-4 font-heading text-[28px] font-semibold tracking-heading text-rose sm:text-[34px]">{g.title}</h2>
            <Accordion items={g.items.map((it) => ({ title: it.q, body: <p>{it.a}</p> }))} />
          </section>
        ))}
      </div>

      <div className="mx-auto mt-16 max-w-4xl rounded-lg bg-petal px-6 py-10 text-center sm:rounded-2xl">
        <p className="font-heading text-[26px] font-semibold tracking-heading text-rose sm:text-[32px]">Still have a question?</p>
        <p className="mt-2 font-detail text-[15px] font-medium text-ink/80">We answer every email within one business day.</p>
        <Link href="mailto:hello@mireya.com" className="btn-primary mt-6 inline-block rounded-md px-8 py-3.5 font-detail text-[15px] font-normal uppercase tracking-[0.06em]">
          Email us
        </Link>
      </div>
    </div>
  );
}
