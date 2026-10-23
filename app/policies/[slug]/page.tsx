import { notFound } from "next/navigation";
import Link from "next/link";
import { policies } from "@/lib/policies";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return Object.keys(policies).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props) {
  return { title: policies[params.slug]?.title ?? "Policy" };
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const OTHER = [
  { slug: "terms", label: "Terms of Use" },
  { slug: "privacy", label: "Privacy Policy" },
  { slug: "text-terms", label: "Text Terms" },
  { slug: "do-not-sell", label: "Do Not Sell or Share" },
];

export default function PolicyPage({ params }: Props) {
  const policy = policies[params.slug];
  if (!policy) notFound();

  return (
    <div className="container-site pb-16 pt-10 lg:pb-24 lg:pt-14">
      <h1 className="text-center font-heading text-[36px] font-semibold leading-none tracking-heading text-rose sm:text-[48px]">{policy.title}</h1>

      <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[280px_1fr] lg:gap-16">
        {/* Side menu */}
        <aside className="lg:sticky lg:top-44 lg:self-start">
          <nav className="rounded-lg bg-petal/70 px-6 py-6 sm:rounded-2xl">
            <ul className="space-y-3 font-detail text-[14px] font-medium leading-snug text-ink/80">
              {policy.sections.map((s) => (
                <li key={s.heading}>
                  <a href={`#${slugify(s.heading)}`} className="hover:text-rose">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-5 px-2 font-detail text-[13px] font-medium text-ink/60">
            <p className="font-semibold text-ink/70">Other policies</p>
            <ul className="mt-2 space-y-1.5">
              {OTHER.filter((o) => o.slug !== params.slug).map((o) => (
                <li key={o.slug}>
                  <Link href={`/policies/${o.slug}`} className="underline underline-offset-2 hover:text-rose">
                    {o.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/policies/shipping-returns" className="underline underline-offset-2 hover:text-rose">
                  Shipping, Exchanges &amp; Returns
                </Link>
              </li>
            </ul>
          </div>
        </aside>

        {/* Body */}
        <article className="max-w-4xl font-detail text-[16px] font-medium leading-relaxed text-ink/85">
          <p className="font-heading text-[22px] font-semibold tracking-heading text-rose">{policy.title}</p>
          <p className="mt-2 text-[15px] text-ink/65">Last updated: {policy.updated}</p>
          {policy.intro?.map((p, i) => (
            <p key={i} className="mt-5">
              {p}
            </p>
          ))}
          {policy.notice && <p className="mt-5 text-[15px] font-semibold uppercase leading-relaxed text-ink">{policy.notice}</p>}

          {policy.sections.map((s) => (
            <section key={s.heading} id={slugify(s.heading)} className="mt-12 scroll-mt-44">
              <h2 className="font-heading text-[24px] font-semibold leading-tight tracking-heading text-rose sm:text-[26px]">{s.heading}</h2>
              {s.summary && <p className="mt-3 underline decoration-rose/50 underline-offset-4">{s.summary}</p>}
              {s.body?.map((p, i) => (
                <p key={i} className="mt-4">
                  {p}
                </p>
              ))}
              {s.items && (
                <ol className="mt-4 space-y-3 pl-7 [counter-reset:item]">
                  {s.items.map((it) => (
                    <li key={it.title} className="relative [counter-increment:item] before:absolute before:-left-7 before:text-[14px] before:text-ink/60 before:content-[counter(item,upper-alpha)'.']">
                      <span className="font-semibold text-ink">{it.title}</span> {it.body}
                    </li>
                  ))}
                </ol>
              )}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
