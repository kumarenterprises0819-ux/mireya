export const metadata = { title: "Size guide" };

const alpha = [
  ["XS", "0–2", "32–33", "24–25", "34–35"],
  ["S", "4–6", "34–35", "26–27", "36–37"],
  ["M", "8–10", "36–37", "28–29", "38–39"],
  ["L", "12–14", "38–40", "30–32", "40–42"],
  ["XL", "16–18", "41–43", "33–35", "43–45"],
  ["2X", "20–22", "44–46", "36–38", "46–48"],
  ["3X", "24–26", "47–49", "39–41", "49–51"],
];

const braBands = [
  ["32", "27–28"],
  ["34", "29–30"],
  ["36", "31–32"],
  ["38", "33–34"],
  ["40", "35–36"],
  ["42", "37–38"],
  ["44", "39–40"],
];

export default function SizeGuidePage() {
  return (
    <div className="container-site py-12">
      <div className="max-w-2xl">
        <h1 className="font-display text-5xl tracking-tightest sm:text-6xl">Find your size</h1>
        <p className="mt-5 text-lg text-ink/75">
          Measure over a non-padded bra with a soft tape, snug but not tight. If you land between two sizes, most
          people prefer the smaller band and larger cup for bras, and the larger size for bralettes and sleepwear.
        </p>
      </div>

      <section className="mt-12">
        <h2 className="font-display text-3xl">Bralettes, bottoms and sleepwear</h2>
        <p className="mt-2 text-ink/70">Measurements in inches.</p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-ink/10">
          <table className="w-full min-w-[560px] text-left text-[15px]">
            <thead className="bg-petal">
              <tr>
                {["Size", "US size", "Bust", "Waist", "Hips"].map((h) => (
                  <th key={h} className="px-4 py-3 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {alpha.map((row) => (
                <tr key={row[0]} className="border-t border-ink/10">
                  {row.map((cell, i) => (
                    <td key={i} className={`px-4 py-3 ${i === 0 ? "font-medium" : "text-ink/75"}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl">Bras: band size</h2>
          <p className="mt-2 text-ink/70">Measure directly under your bust, where the band sits.</p>
          <div className="mt-5 overflow-hidden rounded-2xl border border-ink/10">
            <table className="w-full text-left text-[15px]">
              <thead className="bg-petal">
                <tr>
                  <th className="px-4 py-3 font-medium">Band</th>
                  <th className="px-4 py-3 font-medium">Underbust (in)</th>
                </tr>
              </thead>
              <tbody>
                {braBands.map(([band, under]) => (
                  <tr key={band} className="border-t border-ink/10">
                    <td className="px-4 py-3 font-medium">{band}</td>
                    <td className="px-4 py-3 text-ink/75">{under}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <h2 className="font-display text-3xl">Bras: cup size</h2>
          <p className="mt-2 text-ink/70">
            Measure around the fullest part of your bust, then subtract your band size. Each inch of difference is one
            cup size.
          </p>
          <ul className="mt-5 space-y-2 rounded-2xl bg-petal p-5 text-[15px]">
            <li>1 inch → A</li>
            <li>2 inches → B</li>
            <li>3 inches → C</li>
            <li>4 inches → D</li>
            <li>5 inches → DD</li>
            <li>6 inches → DDD / F</li>
          </ul>
          <p className="mt-4 text-[14px] text-ink/65">
            Example: 34-inch underbust and 37-inch bust is a 34C.
          </p>
        </div>
      </section>

      <section className="mt-14 max-w-2xl rounded-2xl bg-petal p-6">
        <p className="font-display text-2xl">Still not sure?</p>
        <p className="mt-2 text-[15px] text-ink/75">
          Email us your measurements and the style you like and we&apos;ll recommend a size. Exchanges are free within
          30 days, so there is no risk in trying.
        </p>
      </section>
    </div>
  );
}
