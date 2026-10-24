import Link from "next/link";
import ImageSlot from "@/components/ImageSlot";
import ProductRow from "@/components/ProductRow";
import { getProducts } from "@/lib/products";
import { getSiteImages, img } from "@/lib/site-images";
import {
  hero,
  savingsStrip,
  sections,
  cozyShop,
  featureBanner,
  featureRow,
  categories,
  edit,
  campaignImage,
  fitQuiz,
  justLanded,
  gifts,
} from "@/lib/home";

export const revalidate = 60;

export default async function HomePage() {
  const [best, loved, newest, sale, everything, S] = await Promise.all([
    getProducts({ featured: true, limit: 10 }),
    getProducts({ limit: 10 }),
    getProducts({ filter: "new", limit: 10 }),
    getProducts({ filter: "sale", limit: 10 }),
    getProducts(), // used to find other colors of the same style for the swatches
    getSiteImages(),
  ]);
  const onRepeat = best.length ? best : loved;
  const fallFor = sale.length >= 4 ? sale : [...sale, ...newest.filter((p) => !sale.some((x) => x.id === p.id))].slice(0, 10);

  return (
    <>
      {/* ---------- Hero (full width) ---------- */}
      <section className="px-0 sm:px-4 lg:px-6">
        {hero.mode === "image" ? (
          <Link href="/shop" aria-label="Shop the collection" className="block">
            <ImageSlot src={img(S, "home.hero", hero.image)} alt="Softness, worn close — silk, lace, loungewear" priority className="aspect-[16/9] sm:rounded-2xl" />
          </Link>
        ) : (
          <>
            {/* ---- Phone: text panel on top, photo below ---- */}
            <div className="lg:hidden">
              {savingsStrip && (
                <Link
                  href={savingsStrip.href}
                  className="mx-4 mb-3 flex items-center justify-between rounded-md border border-ink/15 bg-white px-4 py-3 font-detail text-[14px] font-semibold tracking-normal"
                >
                  <span className="flex items-center gap-2">
                    <TagIcon /> {savingsStrip.text}
                  </span>
                  <span className="underline underline-offset-2">{savingsStrip.linkLabel} ›</span>
                </Link>
              )}
              <div className="bg-[#3b0f23] px-5 py-8 text-center text-white">
                <p className="font-heading text-[22px] italic">{hero.eyebrow}!</p>
                <h1 className="mt-1 font-heading text-[26px] leading-none">
                  Up to
                  <span className="mt-1 block text-[52px] font-medium leading-none">{hero.headline.replace(/^up to\s*/i, "").toUpperCase()}</span>
                </h1>
                <p className="mt-3 font-detail text-[13px] tracking-normal text-white/85">{hero.sub}</p>
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {hero.chips.map((c) => (
                    <Link
                      key={c.label}
                      href={c.href}
                      className="rounded-sm bg-rose px-2 py-2.5 font-detail text-[15px] font-medium tracking-normal text-white hover:bg-rose-deep"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
              <ImageSlot src={img(S, "home.hero.mobile", hero.mobileImage) ?? img(S, "home.hero", hero.image)} alt="Mireya campaign" priority className="aspect-[4/5]" sizes="100vw" />
            </div>

            {/* ---- Desktop: text over the photo ---- */}
            <ImageSlot
              src={img(S, "home.hero", hero.image)}
              alt="Mireya campaign"
              priority
              className="hidden items-center sm:rounded-2xl lg:flex lg:aspect-[16/9]"
            >
              <div
                className={`relative z-10 flex w-full justify-center px-6 py-16 text-center lg:justify-end lg:px-24 lg:text-center ${
                  hero.textOnImage === "light" ? "text-white" : "text-ink"
                }`}
              >
                <div className="max-w-xl">
                  <p className={`font-display text-2xl italic sm:text-3xl ${hero.textOnImage === "light" ? "text-white" : "text-wine"}`}>
                    {hero.eyebrow}
                  </p>
                  <h1 className="mt-1 whitespace-nowrap font-display text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] tracking-tightest">
                    {hero.headline}
                  </h1>
                  <p className={`mt-4 text-[15px] ${hero.textOnImage === "light" ? "text-white/80" : "text-ink/70"}`}>{hero.sub}</p>
                  <div className="mx-auto mt-9 grid max-w-lg grid-cols-2 gap-3">
                    {hero.chips.map((c) => (
                      <Link
                        key={c.label}
                        href={c.href}
                        className="bg-white px-4 py-3.5 text-center text-[13px] font-medium uppercase tracking-wide text-ink transition-colors hover:bg-petal"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </ImageSlot>
          </>
        )}
      </section>

      {/* ---------- On repeat ---------- */}
      <ProductRow title={sections.onRepeat.title} products={onRepeat} siblings={everything} href="/shop?f=best" />

      {/* ---------- Feature banner + row ---------- */}
      <section className="px-0 sm:px-4 lg:px-6">
        <Link href={featureBanner.href} aria-label={featureBanner.alt} className="block">
          {/* phone: tall */}
          <ImageSlot src={img(S, "home.feature.mobile", featureBanner.mobileImage) ?? img(S, "home.feature", featureBanner.image)} alt={featureBanner.alt} className="aspect-[4/5] sm:hidden" sizes="100vw" />
          {/* desktop: wide */}
          <ImageSlot src={img(S, "home.feature", featureBanner.image)} alt={featureBanner.alt} className="hidden aspect-[16/9] sm:block sm:rounded-2xl lg:aspect-[21/9]" sizes="100vw" />
        </Link>
      </section>
      <ProductRow title={featureRow.title} products={newest.length ? newest : onRepeat} siblings={everything} href={featureRow.href} />

      {/* ---------- Cozy shop banner ---------- */}
      <section className="container-site">
        <SplitBanner {...cozyShop} />
      </section>

      {/* ---------- Categories ---------- */}
      <section className="py-14">
        <h2 className="text-center section-title">Categories to love</h2>
        <div className="mt-8 flex snap-x gap-3 overflow-x-auto px-4 pb-3 scroll-pl-4 sm:gap-4 sm:px-6 sm:scroll-pl-6 lg:mx-auto lg:max-w-site lg:px-8 lg:scroll-pl-8">
          {categories.map((c) => (
            <Link key={c.label} href={c.href} className="group w-[46vw] shrink-0 snap-start sm:w-[32vw] lg:w-[calc((100%-4rem)/5)]">
              <ImageSlot src={img(S, `home.cat.${c.href.split("c=")[1]}`, c.image)} alt={c.label} className="aspect-[4/5] rounded-lg sm:rounded-2xl" sizes="(min-width:1024px) 20vw, 46vw" />
              <p className="mt-2 font-detail text-[14px] font-normal uppercase leading-tight tracking-[0.08em] text-rose group-hover:text-rose-deep sm:mt-3 sm:text-[17px]">{c.label}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- The Mireya Edit ---------- */}
      <section className="container-site">
        <ImageSlot src={img(S, "home.edit", edit.image)} alt={edit.title} className="aspect-[4/5] rounded-2xl sm:aspect-[16/9]" sizes="100vw" />
        <div className="py-10 text-center">
          <h2 className="section-title">{edit.title}</h2>
          {/* Zapfino Extra LT Pro 49pt (65px), tracking -40 */}
          <p className="mx-auto mt-3 font-script text-[32px] leading-[1.4] tracking-heading text-rose sm:text-[65px]">{edit.sub}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-24 gap-y-4">
            <Link
              href={edit.primary.href}
              className="rounded-md bg-black px-8 py-3.5 font-detail text-[17px] font-normal uppercase leading-none tracking-[0.06em] text-white transition-colors hover:bg-[#262626] sm:text-[18px]"
            >
              {edit.primary.label}
            </Link>
            <Link
              href={edit.secondary.href}
              className="font-detail text-[17px] font-normal uppercase leading-none tracking-[0.06em] text-ink underline-offset-4 hover:text-rose hover:underline sm:text-[18px]"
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
        <ImageSlot src={img(S, "home.campaign", campaignImage)} alt="Mireya campaign" className="aspect-[4/5] rounded-2xl sm:aspect-[16/7] lg:aspect-[21/9]" sizes="100vw" />
      </section>

      {/* ---------- Fit quiz ---------- */}
      <section className="container-site py-14">
        {/* Phone: square GIF on top, text below. Desktop: 60/40 split, text left, GIF right. */}
        <div className="grid overflow-hidden rounded-2xl border border-ink lg:grid-cols-[3fr_2fr]">
          <div className="order-2 flex flex-col items-center justify-center px-6 py-10 text-center lg:order-1 lg:px-14 lg:py-12">
            <h2 className="section-title">{fitQuiz.title}</h2>
            {/* Zapfino Extra LT Pro, tracking -40 */}
            <p className="-mt-1 font-script text-[26px] leading-[1.5] tracking-heading text-rose sm:text-[48px]">{fitQuiz.italic}</p>
            {/* Cormorant Garamond Light 22, tracking -40 */}
            <p className="mt-2 max-w-2xl font-heading text-[18px] font-light tracking-heading text-ink sm:text-[22px]">{fitQuiz.body}</p>
            {/* Amandine Medium 22, tracking -40 */}
            <Link
              href={fitQuiz.href}
              className="mt-6 rounded-md bg-black px-12 py-3.5 font-detail text-[17px] font-normal uppercase leading-none tracking-[0.06em] text-white transition-colors hover:bg-[#262626] sm:text-[18px]"
            >
              {fitQuiz.cta}
            </Link>
          </div>
          {/* GIF: plain <img> so the animation plays (next/image would freeze it) */}
          <div className="relative order-1 aspect-square bg-sand p-4 lg:order-2 lg:aspect-auto lg:min-h-[460px] lg:p-0">
            {img(S, "home.fit", fitQuiz.image) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={img(S, "home.fit", fitQuiz.image)!} alt="Find your fit" className="h-full w-full rounded-lg object-cover lg:rounded-none" />
            ) : (
              <div className="art-placeholder h-full w-full rounded-lg opacity-60 lg:rounded-none" />
            )}
          </div>
        </div>
      </section>

      {/* ---------- Styles to fall for ---------- */}
      <ProductRow title={sections.fallFor.title} products={fallFor} siblings={everything} href="/shop?f=sale" />

      {/* ---------- Just landed (vertical videos) ---------- */}
      <section className="py-10 text-center">
        <h2 className="section-title">{sections.justLanded.title}</h2>
        <div className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 scroll-pl-4 sm:gap-4 sm:px-6 sm:scroll-pl-6 lg:mx-auto lg:max-w-site lg:px-8 lg:scroll-pl-8">
          {justLanded.map((raw, i) => { const item = { ...raw, video: img(S, `home.landed.${i + 1}`, raw.video), poster: img(S, `home.landed.${i + 1}.poster`, raw.poster) }; return (
            <Link
              key={i}
              href={item.href}
              className="relative aspect-[9/16] w-[74vw] shrink-0 snap-start overflow-hidden rounded-lg bg-sand sm:w-[40vw] sm:rounded-2xl lg:w-[calc((100%-3rem)/4)]"
            >
              {item.video ? (
                <video
                  src={item.video}
                  poster={item.poster ?? undefined}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <ImageSlot src={item.poster} alt={`New arrival ${i + 1}`} className="absolute inset-0" sizes="(min-width:1024px) 25vw, 74vw" />
              )}
            </Link>
          ); })}
        </div>
        <Link
          href={sections.justLanded.href}
          className="mt-6 inline-block rounded-md bg-ink px-9 py-3.5 font-detail text-[17px] font-normal uppercase leading-none tracking-[0.06em] text-porcelain transition-colors hover:bg-wine sm:text-[18px]"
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
            className="mt-7 inline-block rounded-md bg-rose px-9 py-3.5 font-detail text-[17px] font-normal uppercase leading-none tracking-[0.06em] text-white transition-colors hover:bg-rose-deep sm:text-[18px]"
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
      {/* Phones: photo on top (tall), text below. Desktop: text left, photo right. */}
      <div className="order-2 flex flex-col items-center justify-center px-6 py-12 text-center lg:order-1 lg:min-h-[460px] lg:px-16 lg:py-16">
        <h2 className="font-heading text-[30px] font-medium italic leading-none tracking-heading text-[#e678a5] sm:text-[38px]">{title}</h2>
        <p className="mt-2 font-heading text-[19px] font-light leading-snug tracking-heading sm:text-[24px]">{body}</p>
        {note && <p className="mt-2 text-[13px] text-white/50">{note}</p>}
        <Link
          href={href}
          className={`mt-8 inline-block rounded-md px-9 py-3.5 font-detail text-[17px] font-normal uppercase leading-none tracking-[0.06em] transition-colors sm:text-[18px] ${
            ctaStyle === "rose" ? "bg-rose text-white hover:bg-rose-deep" : "bg-[#171717] text-white hover:bg-[#262626]"
          }`}
        >
          {cta}
        </Link>
      </div>
      <ImageSlot src={image} alt={title} className="order-1 aspect-[4/5] sm:aspect-[16/9] lg:order-2 lg:aspect-auto" sizes="(min-width:1024px) 33vw, 100vw" />
    </div>
  );
}

function TagIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#b03a6a" strokeWidth="1.8" aria-hidden>
      <path d="M3 12V4h8l9 9-8 8-9-9Z" strokeLinejoin="round" />
      <circle cx="7.5" cy="8.5" r="1.3" fill="#b03a6a" stroke="none" />
    </svg>
  );
}
