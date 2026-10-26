import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import ImageSlot from "@/components/ImageSlot";
import ShopFilters from "@/components/ShopFilters";
import { getProducts, type ProductFilter } from "@/lib/products";
import { CATEGORY_LABELS } from "@/lib/format";
import { shopPages } from "@/lib/shop";
import { getSiteImages, img } from "@/lib/site-images";
import type { Product } from "@/lib/types";

export const revalidate = 60;

const FILTERS: ProductFilter[] = ["sale", "new", "best"];
const SORTS = [
  { label: "Recommended", value: "recommended" },
  { label: "Newest", value: "newest" },
  { label: "Price: low to high", value: "price-asc" },
  { label: "Price: high to low", value: "price-desc" },
];

type Params = { c?: string; f?: string; color?: string; sort?: string; q?: string };

function pageKey(p: Params) {
  if (p.f && FILTERS.includes(p.f as ProductFilter)) return p.f;
  if (p.c && CATEGORY_LABELS[p.c]) return p.c;
  return "all";
}

export function generateMetadata({ searchParams }: { searchParams: Params }) {
  const key = pageKey(searchParams);
  const page = shopPages[key];
  if (searchParams.q) return { title: `Search: ${searchParams.q}` };
  return { title: page.title ? (page.sub ? `${page.title} — ${page.sub}` : page.title) : key === "new" ? "New arrivals" : "Shop" };
}

export default async function ShopPage({ searchParams }: { searchParams: Params }) {
  const key = pageKey(searchParams);
  const page = searchParams.q ? { title: `Results for “${searchParams.q}”` } : shopPages[key];
  const category = searchParams.c && CATEGORY_LABELS[searchParams.c] ? searchParams.c : undefined;
  const filter = FILTERS.includes(searchParams.f as ProductFilter) ? (searchParams.f as ProductFilter) : undefined;

  const S = await getSiteImages();
  let products = await getProducts({ category, filter });
  const q = (searchParams.q ?? "").trim().toLowerCase();
  if (q) {
    products = products.filter((p) => `${p.name} ${p.color ?? ""} ${CATEGORY_LABELS[p.category] ?? ""} ${p.description ?? ""}`.toLowerCase().includes(q));
  }

  // Color options come from what's actually in this listing
  const colorOptions = Array.from(new Set(products.map((p) => p.color).filter(Boolean) as string[]))
    .sort()
    .map((c) => ({ label: c, value: c.toLowerCase() }));
  if (searchParams.color) products = products.filter((p) => p.color?.toLowerCase() === searchParams.color!.toLowerCase());

  const sort = SORTS.some((s) => s.value === searchParams.sort) ? searchParams.sort! : "recommended";
  if (sort === "price-asc") products = [...products].sort((a, b) => a.price_cents - b.price_cents);
  if (sort === "price-desc") products = [...products].sort((a, b) => b.price_cents - a.price_cents);
  if (sort === "newest") products = [...products].sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at));

  // Group colors of the same style so the card shows swatches
  const all = await getProducts();
  const colorsFor = (p: Product) => all.filter((x) => x.name === p.name && x.category === p.category);

  const groups = [
    ...(colorOptions.length > 1 ? [{ key: "color", label: "Color", options: colorOptions }] : []),
    ...(filter
      ? [{ key: "c", label: "Product type", options: Object.entries(CATEGORY_LABELS).map(([value, label]) => ({ label, value })) }]
      : []),
  ];

  return (
    <div className="container-site pb-16 pt-8 lg:pb-24 lg:pt-10">
      {/* Title (hidden when title is empty) */}
      {page.title && (
      <div className="text-center">
        <h1 className={`font-heading text-[40px] font-semibold leading-none ${searchParams.q ? "" : "uppercase"} tracking-heading text-rose sm:text-[52px]`}>{page.title}</h1>
        {page.sub && <p className="mt-2 font-heading text-[28px] font-medium leading-none tracking-heading text-rose sm:text-[44px]">{page.sub}</p>}
      </div>
      )}

      {/* Category tiles */}
      {page.tiles && (
        <div className="-mx-4 mt-8 flex gap-3 overflow-x-auto px-4 pb-2 scroll-pl-4 snap-x sm:-mx-6 sm:px-6 lg:mx-0 lg:mt-10 lg:grid lg:grid-cols-6 lg:gap-4 lg:overflow-visible lg:px-0">
          {page.tiles.map((t) => (
            <Link key={t.label} href={t.href} className="group w-[40vw] shrink-0 snap-start sm:w-[28vw] lg:w-auto">
              <ImageSlot src={img(S, `shop.tile.${t.href.includes("c=") ? t.href.split("c=")[1] : "all"}`, t.image)} alt={t.label} sizes="(min-width: 1024px) 16vw, 40vw" className="aspect-[4/5] rounded-lg" />
              <p className="mt-3 text-center font-heading text-[18px] font-semibold leading-tight tracking-heading text-rose sm:text-[22px]">
                {t.label}
                {t.from && <span className="block font-detail text-[14px] font-semibold text-ink sm:text-[15px]">{t.from}</span>}
              </p>
            </Link>
          ))}
        </div>
      )}

      {/* Filters */}
      <div className={page.title || page.tiles ? "mt-10 border-t border-ink/15 pt-6 lg:mt-12" : ""}>
        <ShopFilters groups={groups} current={{ c: searchParams.c, f: searchParams.f, color: searchParams.color, sort: searchParams.sort, q: searchParams.q }} sortOptions={SORTS} count={products.length} />
      </div>

      {/* Grid */}
      {products.length === 0 ? (
        <div className="mt-8 rounded-2xl bg-petal p-10 text-center">
          <p className="font-heading text-[28px] font-semibold tracking-heading text-rose">Nothing here yet.</p>
          <p className="mt-2 font-detail text-[15px] text-ink/70">
            <Link href="/shop" className="underline underline-offset-4 hover:text-rose">
              Browse everything
            </Link>{" "}
            or join the list to hear about the next drop.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4 lg:gap-x-4 lg:gap-y-10">
          {page.promo && (
            <Link href={page.promo.href} className="relative flex aspect-[4/5] flex-col items-center justify-center rounded-lg bg-rose p-6 text-center text-white sm:rounded-2xl">
              <span className="absolute left-5 top-6 -rotate-12 rounded-sm bg-petal px-3 py-1 font-detail text-[12px] font-semibold text-rose sm:text-[14px]">{page.promo.eyebrow}</span>
              <span className="font-heading text-[18px] font-medium tracking-heading sm:text-[24px]">{page.promo.small}</span>
              <span className="font-display text-[44px] font-bold uppercase leading-none tracking-tightest sm:text-[64px]">{page.promo.big}</span>
              <span className="mt-2 font-script text-[16px] sm:text-[22px]">New markdowns</span>
              <span className="absolute bottom-6 left-0 right-0 px-4 font-detail text-[11px] font-medium text-white/80 sm:text-[12px]">{page.promo.note}</span>
            </Link>
          )}
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} colors={colorsFor(p)} priority={i < 4} priceStyle="sale" />
          ))}
        </div>
      )}

      {/* Text block */}
      {page.seo && (
        <section className="mt-16 border-t border-ink/15 pt-10 lg:mt-24 lg:pt-12">
          <div className="mx-auto max-w-5xl font-detail">
            <h2 className="font-heading text-[30px] font-semibold tracking-heading text-rose">{page.seo.heading}</h2>
            {page.seo.intro.map((t, i) => (
              <p key={i} className="mt-3 text-[15px] font-medium leading-relaxed text-ink/80">
                {t}
              </p>
            ))}
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {page.seo.sections.map((s) => (
                <div key={s.heading}>
                  <h3 className="font-heading text-[22px] font-semibold tracking-heading text-rose">{s.heading}</h3>
                  <p className="mt-1 text-[15px] font-medium leading-relaxed text-ink/80">{s.body}</p>
                </div>
              ))}
            </div>
            <h3 className="mt-10 font-heading text-[26px] font-semibold tracking-heading text-rose">FAQs</h3>
            <dl className="mt-3 space-y-4">
              {page.seo.faqs.map((f) => (
                <div key={f.q}>
                  <dt className="text-[15px] font-semibold">{f.q}</dt>
                  <dd className="mt-0.5 text-[15px] font-medium leading-relaxed text-ink/80">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* Useful links */}
      {page.links && (
        <section className="mt-12">
          <h2 className="font-heading text-[26px] font-semibold tracking-heading text-rose">Useful links</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {page.links.map((l) => (
              <Link key={l.label} href={l.href} className="rounded-md bg-petal px-3 py-1.5 font-detail text-[14px] font-semibold text-ink hover:bg-rose hover:text-white">
                {l.label}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
