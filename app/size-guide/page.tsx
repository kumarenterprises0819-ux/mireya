import ImageSlot from "@/components/ImageSlot";
import Accordion from "@/components/Accordion";
import BraSketch from "@/components/BraSketch";
import { getSiteImages, img } from "@/lib/site-images";
import { fitHero, findSize, steps, sisterSize, styles, padding, alphaSizes, fitFaq } from "@/lib/fit";

export const metadata = { title: "Size & fit guide", description: "Measure yourself in three steps and find your perfect bra size. Bras A to G cups, everything else XS to 3X." };

function Table({ heading, rows }: { heading: string[]; rows: string[][] }) {
  return (
    <table className="w-full max-w-sm font-detail text-[15px]">
      <thead>
        <tr className="border-b-2 border-ink text-left text-[13px] font-semibold uppercase tracking-wide">
          {heading.map((h) => (
            <th key={h} className="py-2 pr-4">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-ink/10">
        {rows.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className={`py-2.5 pr-4 ${i === 0 ? "font-semibold" : "font-medium"}`}>
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default async function SizeGuidePage() {
  const S = await getSiteImages();
  return (
    <div className="pb-16 lg:pb-24">
      {/* Hero */}
      <div className="container-site pt-4 lg:pt-6">
        <ImageSlot src={img(S, "fit.hero", fitHero.image)} alt="Fit guide" priority sizes="100vw" className="aspect-[4/5] rounded-lg sm:aspect-[16/9] sm:rounded-2xl lg:aspect-[21/9]">
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center lg:left-[8%] lg:w-[46%] lg:items-start lg:text-left">
            <p className="font-heading text-[40px] font-semibold leading-none tracking-heading text-rose sm:text-[60px]">{fitHero.title}</p>
            <p className="mt-2 font-script text-[26px] leading-[1.8] text-rose sm:text-[40px]">{fitHero.script}</p>
          </div>
        </ImageSlot>
      </div>

      <div className="container-site">
        <div className="mx-auto max-w-5xl">
          {/* Find your size */}
          <h1 className="mt-12 font-heading text-[36px] font-semibold tracking-heading text-rose sm:text-[48px] lg:mt-16">{findSize.title}</h1>
          <p className="mt-3 max-w-3xl font-detail text-[16px] font-medium leading-relaxed text-ink/80">{findSize.intro}</p>

          <div className="mt-8 space-y-10 lg:mt-10 lg:space-y-12">
            {steps.map((s, i) => (
              <div key={s.title} className="grid gap-6 lg:grid-cols-2 lg:gap-10">
                <ImageSlot src={img(S, `fit.step.${i + 1}`, s.image)} alt={s.title} sizes="(min-width: 1024px) 40vw, 100vw" className={`aspect-[4/5] rounded-lg sm:rounded-2xl ${i % 2 ? "lg:order-2" : ""}`} />
                <div className="lg:self-center">
                  <h2 className="font-heading text-[26px] font-semibold leading-tight tracking-heading text-rose sm:text-[30px]">{s.title}</h2>
                  <p className="mt-2 font-detail text-[15px] font-medium leading-relaxed text-ink/80">{s.body}</p>
                  {s.table && (
                    <div className="mt-5">
                      <Table heading={s.table.heading} rows={s.table.rows} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-lg bg-petal px-6 py-6 sm:rounded-2xl lg:px-8">
            <p className="font-heading text-[22px] font-semibold tracking-heading text-rose">{sisterSize.title}</p>
            <p className="mt-1 font-detail text-[15px] font-medium leading-relaxed text-ink/80">{sisterSize.body}</p>
          </div>

          {/* Styles */}
          <h2 className="mt-16 font-heading text-[32px] font-semibold tracking-heading text-rose sm:text-[40px] lg:mt-20">{styles.title}</h2>
          <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {styles.items.map((it) => (
              <div key={it.key} className="grid grid-cols-[120px_1fr] items-start gap-4 sm:grid-cols-[150px_1fr]">
                <BraSketch kind={it.key} className="w-full" />
                <div>
                  <p className="font-heading text-[24px] font-semibold tracking-heading text-rose">{it.name}</p>
                  <p className="mt-1 font-detail text-[15px] font-medium leading-relaxed text-ink/80">{it.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Padding */}
          <h2 className="mt-16 font-heading text-[32px] font-semibold tracking-heading text-rose sm:text-[40px] lg:mt-20">{padding.title}</h2>
          <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {padding.items.map((it) => (
              <div key={it.key} className="grid grid-cols-[120px_1fr] items-start gap-4 sm:grid-cols-[150px_1fr]">
                <BraSketch kind={it.key} className="w-full" />
                <div>
                  <p className="font-heading text-[24px] font-semibold tracking-heading text-rose">{it.name}</p>
                  <p className="mt-1 font-detail text-[15px] font-medium leading-relaxed text-ink/80">{it.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Alpha sizes */}
          <h2 className="mt-16 font-heading text-[32px] font-semibold tracking-heading text-rose sm:text-[40px] lg:mt-20">{alphaSizes.title}</h2>
          <p className="mt-2 max-w-3xl font-detail text-[15px] font-medium leading-relaxed text-ink/80">{alphaSizes.intro}</p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[520px] font-detail text-[15px]">
              <thead>
                <tr className="border-b-2 border-ink text-left text-[13px] font-semibold uppercase tracking-wide">
                  {alphaSizes.heading.map((h) => (
                    <th key={h} className="py-2 pr-4">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {alphaSizes.rows.map((r) => (
                  <tr key={r[0]}>
                    {r.map((c, i) => (
                      <td key={i} className={`py-2.5 pr-4 ${i === 0 ? "font-semibold" : "font-medium"}`}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="container-site mt-16 lg:mt-20">
        <div className="rounded-lg bg-petal px-6 py-10 sm:rounded-2xl lg:px-16 lg:py-14">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-4 font-heading text-[32px] font-semibold tracking-heading text-rose sm:text-[40px]">FAQ</h2>
            <Accordion items={fitFaq.map((f, i) => ({ title: f.q, body: <p>{f.a}</p>, open: i === 0 }))} />
          </div>
        </div>
      </div>
    </div>
  );
}
