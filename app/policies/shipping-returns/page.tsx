import { shipping } from "@/lib/shipping";

export const metadata = { title: "Shipping, exchanges & returns", description: "Free US shipping over $75, free 30-day exchanges and easy returns at Mireya." };

/** Turns **bold** markers into <strong>. */
function rich(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") ? (
      <strong key={i} className="font-semibold text-ink">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );
}

export default function ShippingPage() {
  return (
    <div className="container-site pb-16 pt-4 sm:pt-12 lg:pb-24 lg:pt-16">
      {/* Phone: no big title (the first section heading does the job); desktop: centred title */}
      <h1 className="sr-only text-center font-heading text-[56px] font-semibold leading-[1.05] tracking-heading text-rose sm:not-sr-only">{shipping.title}</h1>

      {/* Three pillars */}
      <div className="mt-10 hidden gap-6 rounded-2xl bg-petal px-6 py-12 sm:grid sm:grid-cols-3 lg:mt-12 lg:px-16 lg:py-16">
        {shipping.pillars.map((p) => (
          <div key={p.title} className="text-center">
            <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-white text-rose">
              <Icon name={p.icon} />
            </span>
            <p className="mt-5 font-heading text-[24px] font-semibold leading-tight tracking-heading text-rose sm:text-[28px]">{p.title}</p>
            <p className="mx-auto mt-2 max-w-xs font-detail text-[15px] font-medium leading-relaxed text-ink/80">{p.body}</p>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-5xl lg:mt-16">
        {/* Processing */}
        <h2 className="font-heading text-[28px] font-semibold tracking-heading text-rose sm:text-[34px]">{shipping.processing.heading}</h2>
        <p className="mt-3 font-detail text-[16px] font-medium leading-relaxed text-ink/80">{shipping.processing.body}</p>

        {/* Table */}
        <div className="mt-8 overflow-hidden rounded-lg border border-ink/15 sm:rounded-2xl">
          <div className="bg-ink py-3 text-center font-heading text-[22px] font-semibold tracking-heading text-white">{shipping.table.heading}</div>
          <table className="w-full font-detail text-[15px]">
            <thead>
              <tr className="bg-sand/60 font-semibold">
                <th className="py-3 pl-5 text-left sm:pl-8" />
                {shipping.table.columns.map((c) => (
                  <th key={c} className="py-3 text-center">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {shipping.table.rows.map((r) => (
                <tr key={r.name}>
                  <td className="py-4 pl-5 sm:pl-8">
                    <p className="font-semibold">{r.name}</p>
                    <p className="text-[13px] font-medium text-ink/60">{r.note}</p>
                  </td>
                  {r.values.map((v, i) => (
                    <td key={i} className={`py-4 text-center ${v === "FREE" ? "font-semibold text-rose" : "font-medium"}`}>
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Sections */}
        {shipping.sections.map((s) => (
          <section key={s.heading} className="mt-12">
            <h2 className="font-heading text-[28px] font-semibold tracking-heading text-rose sm:text-[34px]">{s.heading}</h2>
            {s.paras.map((p, i) => (
              <p key={i} className="mt-3 font-detail text-[16px] font-medium leading-relaxed text-ink/80">
                {rich(p)}
              </p>
            ))}
          </section>
        ))}

        {/* Help */}
        <div className="mt-16 text-center">
          <h2 className="font-heading text-[32px] font-semibold tracking-heading text-rose sm:text-[40px]">{shipping.help.heading}</h2>
          <p className="mx-auto mt-3 max-w-2xl font-detail text-[16px] font-medium leading-relaxed text-ink/80">{shipping.help.body}</p>
        </div>
      </div>
    </div>
  );
}

function Icon({ name }: { name: string }) {
  const common = { width: 34, height: 34, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "truck")
    return (
      <svg {...common}>
        <path d="M3 7h10v8H3zM13 10h4l3 3v2h-7z" />
        <circle cx="7" cy="17" r="1.6" />
        <circle cx="17" cy="17" r="1.6" />
      </svg>
    );
  if (name === "swap")
    return (
      <svg {...common}>
        <path d="M4 8h13l-3-3M20 16H7l3 3" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z" />
      <path d="M4 7l8 4 8-4M12 11v10" />
    </svg>
  );
}
