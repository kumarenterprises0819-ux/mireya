import Link from "next/link";
import ImageSlot from "@/components/ImageSlot";
import ProductRow from "@/components/ProductRow";
import { getProducts } from "@/lib/products";
import {
  hero,
  sections,
  cozyShop,
  categories,
  edit,
  campaignImage,
  fitQuiz,
  justLandedImages,
  gifts,
} from "@/lib/home";

export const revalidate = 60;

export default async function HomePage() {
  const [best, loved, newest, sale, everything] = await Promise.all([
    getProducts({ featured: true, limit: 10 }),
    getProducts({ limit: 10 }),
    getProducts({ filter: "new", limit: 10 }),
    getProducts({ filter: "sale", limit: 10 }),
    getProducts(), // used to find other colors of the same style for the swatches
  ]);
  const onRepeat = best.length ? best : loved;
  const fallFor = sale.length >= 4 ? sale : [...sale, ...newest.filter((p) => !sale.some((x) => x.id === p.id))].slice(0, 10);

  return (
    <>
      {/* ---------- Hero (full width) ---------- */}
      <section className="px-0 sm:px-4 lg:px-6">
        {hero.mode === "image" ? (
          <Link href="/shop" aria-label="Shop the collection" className="block">
            <ImageSlot src={hero.image} alt="Softness, worn close — silk, lace, loungewear" priority className="aspect-[16/9] sm:rounded-2xl" />
          </Link>
        ) : (
        <ImageSlot
          src={hero.image}
          alt="Mireya campaign"
          priority
          className="flex min-h-[78vh] items-center sm:rounded-2xl lg:min-h-[86vh]"
        >
          <div
            className={`relative z-10 flex w-full justify-center px-6 py-16 text-center lg:justify-end lg:px-24 lg:text-center ${
              hero.textOnImage === "light" ? "text-white" : "text-ink"
            }`}
          >
            <div className="max-w-xl">
              <p className={`font-display text-3xl italic sm:text-4xl ${hero.textOnImage === "light" ? "text-white" : "text-wine"}`}>
                {hero.eyebrow}
              </p>
              <h1 className="mt-2 font-display text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.95] tracking-tightest">
                {hero.headline}
              </h1>
              <p className={`mt-4 text-[15px] ${hero.textOnImage === "light" ? "text-white/80" : "text-ink/70"}`}>{hero.sub}</p>
              <div className="mx-auto mt-9 grid max-w-lg grid-cols-2 gap-3">
                {hero.chips.map((c) => (
                  <Link
                    key={c.label}
                    href={c.href}
                    className={`px-4 py-3.5 text-center text-[13px] font-medium uppercase tracking-wide transition-colors ${
                      hero.textOnImage === "light"
                        ? "bg-white text-ink hover:bg-petal"
                        : "bg-rose text-white hover:bg-rose-deep"
                    }`}
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </ImageSlot>
        )}
      </section>

      {/* ---------- On repeat ---------- */}
      <ProductRow title={sections.onRepeat.title} products={onRepeat} siblings={everything} href="/shop?f=best" />

      {/* ---------- Cozy shop banner ---------- */}
      <section className="container-site">
        <SplitBanner {...cozyShop} />
      </section>

      {/* ---------- Categories ---------- */}
      <section className="py-14">
        <h2 className="text-center section-title">Categories to love</h2>
        <div className="mt-8 flex snap-x gap-4 overflow-x-auto px-4 pb-3 sm:px-6 lg:mx-auto lg:max-w-site lg:px-8">
          {categories.map((c) => (
            <Link key={c.label} href={c.href} className="group w-[66vw] shrink-0 snap-start sm:w-[38vw] lg:w-[calc((100%-4rem)/5)]">
              <ImageSlot src={c.image} alt={c.label} className="aspect-[4/5] rounded-xl" sizes="(min-width:1024px) 20vw, 60vw" />
              <p className="mt-3 font-display text-2xl italic text-rose group-hover:text-rose-deep">{c.label}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- The Mireya Edit ---------- */}
      <section className="container-site">
        <ImageSlot src={edit.image} alt={edit.title} className="aspect-[4/5] rounded-2xl sm:aspect-[16/7] lg:aspect-[21/9]" sizes="100vw" />
        <div className="py-10 text-center">
          <h2 className="section-title">{edit.title}</h2>
          {/* Zapfino Extra LT Pro 49pt (65px), tracking -40 */}
          <p className="mx-auto mt-3 font-script text-[32px] leading-[1.4] tracking-heading text-rose sm:text-[65px]">{edit.sub}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-24 gap-y-4">
            <Link
              href={edit.primary.href}
              className="bg-black px-8 py-3 font-display text-[24px] font-medium leading-none text-white transition-colors hover:bg-[#262626]"
            >
              {edit.primary.label}
            </Link>
            <Link
              href={edit.secondary.href}
              className="font-display text-[24px] font-medium uppercase leading-none text-ink hover:text-rose"
            >
              {edit.secondary.label}
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Most loved ---------- */}
      <ProductRow title={sections.mostLoved.title} products={loved} siblings={everything} href="/shop" />

      {/* ---------- Campaign image ---------- */}
      <section className="container-site">
        <ImageSlot src={campaignImage} alt="Mireya campaign" className="aspect-[4/5] rounded-2xl sm:aspect-[16/7] lg:aspect-[21/9]" sizes="100vw" />
      </section>

      {/* ---------- Fit quiz ---------- */}
      <section className="container-site py-14">
        {/* 60 / 40 split, thin border, like the design file */}
        <div className="grid overflow-hidden rounded-2xl border border-ink lg:grid-cols-[3fr_2fr]">
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center lg:px-14">
            <h2 className="section-title">{fitQuiz.title}</h2>
            {/* Zapfino Extra LT Pro, tracking -40 */}
            <p className="-mt-1 font-script text-[26px] leading-[1.5] tracking-heading text-rose sm:text-[48px]">{fitQuiz.italic}</p>
            {/* Cormorant Garamond Light 22, tracking -40 */}
            <p className="mt-2 max-w-2xl font-heading text-[18px] font-light tracking-heading text-ink sm:text-[22px]">{fitQuiz.body}</p>
            {/* Amandine Medium 22, tracking -40 */}
            <Link
              href={fitQuiz.href}
              className="mt-6 bg-black px-12 py-3 font-display text-[20px] font-medium uppercase leading-none tracking-[-0.04em] text-white transition-colors hover:bg-[#262626] sm:text-[22px]"
            >
              {fitQuiz.cta}
            </Link>
          </div>
          <ImageSlot src={fitQuiz.image} alt="Find your fit" className="aspect-[4/3] lg:aspect-auto lg:min-h-[460px]" sizes="(min-width:1024px) 40vw, 100vw" />
        </div>
      </section>

      {/* ---------- Styles to fall for ---------- */}
      <ProductRow title={sections.fallFor.title} products={fallFor} siblings={everything} href="/shop?f=sale" />

      {/* ---------- Just landed ---------- */}
      <section className="container-site py-10 text-center">
        <h2 className="section-title">{sections.justLanded.title}</h2>
        <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
          {justLandedImages.map((src, i) => (
            <ImageSlot key={i} src={src} alt={`New arrival ${i + 1}`} className="aspect-[3/4] rounded-xl" sizes="33vw" />
          ))}
        </div>
        <Link
          href={sections.justLanded.href}
          className="mt-8 inline-block bg-ink px-7 py-3 text-[13px] font-medium uppercase tracking-wide text-porcelain hover:bg-wine"
        >
          {sections.justLanded.cta}
        </Link>
      </section>

      {/* ---------- Gifts banner ---------- */}
      <section className="container-site pt-6">
        {/* Text-only black banner, centered */}
        <div className="rounded-2xl bg-black px-6 py-16 text-center text-white sm:py-20">
          <h2 className="font-heading text-[34px] font-medium italic leading-none tracking-heading text-[#e678a5] sm:text-[48px]">{gifts.title}</h2>
          <p className="mx-auto mt-4 max-w-3xl font-heading text-[19px] font-light leading-snug tracking-heading sm:text-[24px]">{gifts.body}</p>
          <Link
            href={gifts.href}
            className="mt-7 inline-block bg-rose px-9 py-3 font-display text-[19px] font-normal uppercase leading-none tracking-normal text-white transition-colors hover:bg-rose-deep sm:text-[22px]"
          >
            {gifts.cta}
          </Link>
        </div>
      </section>
    </>
  );
}

/** Black banner: text on the left (2/3), photo on the right (1/3); stacked on phones. */
function SplitBanner({
  title,
  body,
  note,
  cta,
  href,
  image,
  ctaStyle = "dark",
}: {
  title: string;
  body: string;
  note?: string;
  cta: string;
  href: string;
  image: string | null;
  ctaStyle?: "dark" | "rose";
}) {
  return (
    <div className="grid overflow-hidden rounded-2xl bg-black text-white lg:grid-cols-[2fr_1fr]">
      {/* Text block sits in the upper third, like the design file */}
      <div className="flex flex-col items-center justify-center px-6 py-16 text-center lg:min-h-[460px] lg:px-16">
        <h2 className="font-heading text-[30px] font-medium italic leading-none tracking-heading text-[#e678a5] sm:text-[38px]">{title}</h2>
        <p className="mt-2 font-heading text-[19px] font-light leading-snug tracking-heading sm:text-[24px]">{body}</p>
        {note && <p className="mt-2 text-[13px] text-white/50">{note}</p>}
        <Link
          href={href}
          className={`mt-8 inline-block px-9 py-3 font-display text-[19px] font-normal uppercase leading-none tracking-normal transition-colors sm:text-[22px] ${
            ctaStyle === "rose" ? "bg-rose text-white hover:bg-rose-deep" : "bg-[#171717] text-white hover:bg-[#262626]"
          }`}
        >
          {cta}
        </Link>
      </div>
      <ImageSlot src={image} alt={title} className="aspect-[4/3] lg:aspect-auto" sizes="(min-width:1024px) 33vw, 100vw" />
    </div>
  );
}
