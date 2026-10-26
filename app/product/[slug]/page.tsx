import { notFound } from "next/navigation";
import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import ProductCard from "@/components/ProductCard";
import AddToCart from "@/components/AddToCart";
import Accordion from "@/components/Accordion";
import MobileGallery from "@/components/MobileGallery";
import ProductReviews, { Stars as RatingStars } from "@/components/ProductReviews";
import RecentlyViewed from "@/components/RecentlyViewed";
import CompleteTheSet from "@/components/CompleteTheSet";
import { getProductBySlug, getProducts } from "@/lib/products";
import { moneyCode, CATEGORY_LABELS, swatchHex } from "@/lib/format";
import { sitewideSale } from "@/lib/home";

export const revalidate = 60;

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props) {
  const product = await getProductBySlug(params.slug);
  if (!product) return { title: "Not found" };
  return {
    title: product.name,
    description: product.description?.slice(0, 160),
    openGraph: { images: product.images?.[0] ? [product.images[0]] : [] },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const everything = await getProducts();
  // Other colors of the same style (same name + category)
  const colors = everything.filter((p) => p.name === product.name && p.category === product.category);
  // "Complete the set": other styles in the same color, then same category
  const sameColor = everything.filter((p) => p.id !== product.id && p.name !== product.name && p.color === product.color);
  const sameCat = everything.filter((p) => p.id !== product.id && p.name !== product.name && p.category === product.category);
  const others = everything.filter((p) => p.id !== product.id && p.name !== product.name);
  const completeTheSet = [...sameColor, ...sameCat, ...others].filter((p, i, a) => a.indexOf(p) === i).slice(0, 6);
  // Need sizes for the quick "+ Add item" buttons
  const setProducts = (await Promise.all(completeTheSet.map((p) => getProductBySlug(p.slug)))).filter(Boolean) as NonNullable<Awaited<ReturnType<typeof getProductBySlug>>>[];
  const related = everything.filter((p) => p.id !== product.id && p.name !== product.name).slice(0, 6);

  const ownCompare = product.compare_at_cents && product.compare_at_cents > product.price_cents ? product.compare_at_cents : null;
  const compareAt = ownCompare ?? (sitewideSale.active ? Math.round((product.price_cents * 100) / (100 - sitewideSale.pct)) : null);
  const onSale = compareAt !== null;
  const pct = onSale ? Math.round((1 - product.price_cents / compareAt) * 100) : 0;
  const images = (product.images?.length ? product.images : []).concat(Array(Math.max(0, 4 - (product.images?.length ?? 0))).fill(null)).slice(0, 8);

  return (
    <div className="py-4 lg:container-site lg:py-8">
      {/* ---------- Phone: title above the photos ---------- */}
      <div className="px-4 pb-4 lg:hidden">
        <p className="font-detail text-[13px] font-semibold uppercase tracking-wide text-ink/55">{CATEGORY_LABELS[product.category]}</p>
        <h1 className="mt-0.5 font-heading text-[28px] font-semibold leading-tight tracking-heading text-rose">{product.name}</h1>
        <p className="mt-1 flex items-center gap-1.5 font-detail text-[13px] text-ink/60">
          <RatingStars n={0} size={13} className="text-rose" /> (No reviews yet)
        </p>
      </div>
      <div className="lg:hidden">
        <MobileGallery images={images} alt={product.name} />
      </div>

      <div className="grid gap-6 px-4 pt-6 lg:grid-cols-[1.55fr_1fr] lg:gap-12 lg:px-0 lg:pt-0">
        {/* ---------- Desktop gallery: two photos side by side, more below ---------- */}
        <div className="hidden grid-cols-2 gap-3 lg:grid">
          {images.map((src, i) => (
            <ProductImage
              key={i}
              src={src}
              alt={`${product.name} ${i + 1}`}
              priority={i < 2}
              sizes="(min-width: 1024px) 30vw, 50vw"
              className="!rounded-none"
            />
          ))}
        </div>

        {/* ---------- Buy panel ---------- */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="hidden lg:block">
            <p className="font-heading text-[13px] font-medium uppercase tracking-[0.12em] text-rose">
              {CATEGORY_LABELS[product.category]}
            </p>
            <h1 className="mt-1 font-heading text-[36px] font-normal italic leading-tight tracking-heading text-rose sm:text-[42px]">
              {product.name}
            </h1>
            <p className="mt-1.5 flex items-center gap-2 font-heading text-[14px] font-medium text-rose">
              <RatingStars n={0} size={13} className="text-rose" /> (No reviews yet)
            </p>
          </div>

          <div className="flex items-baseline gap-3 lg:mt-5">
            <Price cents={product.price_cents} className="text-[30px] text-rose" />
            {onSale && <Price cents={compareAt!} className="text-[19px] text-ink/50 line-through decoration-[1.5px]" />}
          </div>
          {onSale && (
            <p className="mt-2 flex items-center gap-2 font-heading text-[16px] font-bold text-rose">
              {pct}% {sitewideSale.label} <InfoIcon />
            </p>
          )}

          {/* Offers strip */}
          <div className="mt-5 hidden divide-y divide-ink/[0.07] rounded-lg border border-ink/[0.06] bg-white font-detail text-[15px] font-normal text-ink/75 shadow-[0_6px_22px_-6px_rgba(28,16,23,0.14),0_1px_3px_rgba(28,16,23,0.05)] lg:block">
            <p className="flex items-center justify-between gap-3 px-4 py-2">
              <span className="flex items-center gap-2.5"><TagIcon /> Free Shipping on orders above $100</span>
              <InfoIcon />
            </p>
            <p className="flex items-center justify-between gap-3 px-4 py-2">
              <span className="flex items-center gap-2.5"><TagIcon /> 15% off your first order</span>
              <Link href="/account" className="font-medium underline underline-offset-2 hover:text-rose">Sign up ›</Link>
            </p>
          </div>

          {/* Color */}
          {colors.length > 0 && (
            <div className="mt-7">
              <p className="font-heading text-[15px] font-medium text-rose">
                Color: <span className="text-ink/70">{product.color}</span>
              </p>
              <div className="mt-2 flex gap-2.5">
                {colors.map((c) => {
                  const active = c.id === product.id;
                  return (
                    <Link
                      key={c.id}
                      href={`/product/${c.slug}`}
                      aria-label={c.color ?? c.name}
                      aria-current={active ? "true" : undefined}
                      className={`h-9 w-9 rounded-full border-2 ${active ? "border-ink ring-2 ring-white ring-inset" : "border-transparent hover:border-ink/30"}`}
                      style={{ background: c.images?.[0] ? `center/cover url(${c.images[0]})` : swatchHex(c.color ?? "") }}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* Size + add to bag */}
          <div className="mt-7">
            <AddToCart product={product} />
          </div>

          <CompleteTheSet products={setProducts} />

          <div className="mt-8">
            <Accordion
              items={[
                {
                  title: "Shipping & Returns",
                  open: true,
                  body: (
                    <>
                      <p>Free standard shipping on US orders of $75 or more. Below that, a flat $6.95.</p>
                      <p className="mt-2 font-semibold text-ink">Free 30-day exchanges on unworn items with tags and hygiene liner intact.</p>
                      <p className="mt-2">
                        For more,{" "}
                        <Link href="/policies/shipping-returns" className="underline underline-offset-2 hover:text-rose">
                          see shipping &amp; returns
                        </Link>
                        .
                      </p>
                    </>
                  ),
                },
                {
                  title: "Details",
                  body:
                    product.details && product.details.length > 0 ? (
                      <ul className="space-y-1.5">
                        {product.details.map((d, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-rose" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p>Details coming soon.</p>
                    ),
                },
                { title: "Description", body: <p>{product.description ?? "Description coming soon."}</p> },
                {
                  title: "Sustainability Features",
                  body: <p>Made in small runs to avoid overproduction. Packaging is recyclable and plastic-free.</p>,
                },
                { title: "Reviews", right: <RatingStars n={0} size={13} className="text-ink/40" />, body: <p>No reviews yet. Be the first to review this style.</p> },
              ]}
            />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 px-4 lg:mt-20 lg:px-0">
          <h2 className="text-center font-detail text-[16px] font-bold">You might also love these</h2>
          <div className="-mx-4 mt-6 flex gap-3 overflow-x-auto px-4 pb-2 snap-x scroll-pl-4 lg:mx-0 lg:px-0 lg:scroll-pl-0 lg:gap-4">
            {related.map((p) => (
              <div key={p.id} className="w-[46vw] shrink-0 snap-start sm:w-[32vw] lg:w-[calc((100%-4rem)/5)]">
                <ProductCard product={p} colors={everything.filter((x) => x.name === p.name && x.category === p.category)} />
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="px-4 lg:px-0">
        <ProductReviews reviews={[]} productName={product.name} />
        <RecentlyViewed current={product} pool={everything} />
      </div>
    </div>
  );
}

/** "$22" with superscript cents, in Didot Bold. */
function InfoIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="shrink-0 text-ink/70" aria-hidden>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 11v6M12 7.5v.5" strokeLinecap="round" />
    </svg>
  );
}

function TagIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="shrink-0 text-rose" aria-hidden>
      <path d="M3 12.5V4.5A1.5 1.5 0 0 1 4.5 3h8l8.5 8.5a1.5 1.5 0 0 1 0 2.1l-6.9 6.9a1.5 1.5 0 0 1-2.1 0L3 12.5Z" strokeLinejoin="round" />
      <circle cx="8" cy="8" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Price({ cents, className = "" }: { cents: number; className?: string }) {
  const d = Math.floor(cents / 100);
  const c = String(cents % 100).padStart(2, "0");
  return (
    <p className={`font-didot font-bold leading-none ${className}`}>
      ${d}
      <sup className="ml-0.5 text-[0.55em] font-bold">{c}</sup>
    </p>
  );
}
