import { notFound } from "next/navigation";
import { policies } from "@/lib/policies";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return Object.keys(policies).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props) {
  return { title: policies[params.slug]?.title ?? "Policy" };
}

export default function PolicyPage({ params }: Props) {
  const policy = policies[params.slug];
  if (!policy) notFound();

  return (
    <div className="container-site py-12">
      <div className="max-w-2xl">
        <h1 className="font-display text-5xl tracking-tightest sm:text-6xl">{policy.title}</h1>
        <p className="mt-3 text-[14px] text-ink/55">Last updated {policy.updated}</p>
        {policy.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="font-display text-2xl">{s.heading}</h2>
            {s.body.map((p, i) => (
              <p key={i} className="mt-3 text-[16px] leading-relaxed text-ink/80">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
