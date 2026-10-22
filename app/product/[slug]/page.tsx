import { notFound } from "next/navigation";
import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import ProductCard from "@/components/ProductCard";
import AddToCart from "@/components/AddToCart";
import Accordion from "@/components/Accordion";
import MobileGallery from "@/components/MobileGallery";
import { getProductBySlug, getProducts } from "@/lib/products";
import { moneyCode, CATEGORY_LABELS, swatchHex } from "@/lib/format";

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
  const completeTheSet = [...sameColor, ...sameCat.filter((p) => !sameColor.includes(p))].slice(0, 3);
  const related = everything.filter((p) => p.id !== product.id && p.name !== product.name).slice(0, 4);

  const onSale = !!product.compare_at_cents && product.compare_at_cents > product.price_cents;
  const pct = onSale ? Math.round((1 - product.price_cents / product.compare_at_cents!) * 100) : 0;
  const images = product.images?.length ? product.images : [null, null];

  return (
    <div className="py-4 lg:container-site lg:py-8">
      {/* ---------- Phone: title above the photos ---------- */}
      <div className="px-4 pb-4 lg:hidden">
        <p className="font-detail text-[13px] font-semibold uppercase tracking-wide text-ink/55">{CATEGORY_LABELS[product.category]}</p>
        <h1 className="mt-0.5 font-heading text-[28px] font-semibold leading-tight tracking-heading text-rose">{product.name}</h1>
        <p className="mt-1 flex items-center gap-1.5 font-detail text-[13px] text-ink/60">
          <Stars /> (No reviews yet)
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
        <div className="lg:sticky lg:top-36 lg:self-start">
          <div className="hidden lg:block">
            <p className="font-detail text-[13px] font-semibold uppercase tracking-wide text-ink/55">
              {CATEGORY_LABELS[product.category]}
            </p>
            <h1 className="mt-1 font-heading text-[32px] font-semibold leading-tight tracking-heading text-rose sm:text-[38px]">
              {product.name}
            </h1>
            <p className="mt-1 flex items-center gap-1.5 font-detail text-[14px] text-ink/60">
              <Stars /> (No reviews yet)
            </p>
          </div>

          <div className="flex items-baseline gap-3 lg:mt-5">
            <p className="font-heading text-[30px] font-bold leading-none tracking-heading text-rose">{moneyCode(product.price_cents)}</p>
            {onSale && <p className="font-detail text-[16px] text-ink/45 line-through">{moneyCode(product.compare_at_cents!)}</p>}
          </div>
          {onSale && <p className="mt-1 font-heading text-[17px] font-semibold tracking-heading text-rose">Up to {pct}% Off</p>}

          {/* Color */}
          {colors.length > 0 && (
            <div className="mt-7">
              <p className="font-detail text-[15px] font-semibold">
                Color: <span className="font-medium">{product.color}</span>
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

          {/* Complete the set */}
          {completeTheSet.length > 0 && (
            <div className="mt-9">
              <p className="flex items-center gap-3 font-detail text-[15px] font-semibold">
                <span className="h-px flex-1 bg-ink/15" />
                Complete the set
                <span className="h-px flex-1 bg-ink/15" />
              </p>
              <div className="mt-3 rounded-lg bg-petal px-4 py-3">
                <p className="font-heading text-[18px] font-semibold tracking-heading text-rose">Free US shipping over $75</p>
                <p className="font-detail text-[13px] text-ink/70">Add a matching piece to unlock it</p>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {completeTheSet.map((p) => (
                  <Link key={p.id} href={`/product/${p.slug}`} className="group">
                    <ProductImage src={p.images?.[0]} alt={p.name} sizes="15vw" className="!rounded-md" />
                    <p className="mt-1.5 truncate font-heading text-[15px] font-semibold tracking-heading text-rose group-hover:text-rose-deep">{p.name}</p>
                    <p className="font-detail text-[13px] font-semibold text-ink/80">{moneyCode(p.price_cents)}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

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
                { title: "Reviews", right: <Stars />, body: <p>No reviews yet. Be the first to review this style.</p> },
              ]}
            />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 px-4 lg:mt-20 lg:px-0">
          <h2 className="section-title text-center">You may also like</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} colors={everything.filter((x) => x.name === p.name && x.category === p.category)} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Stars() {
  return (
    <span className="flex gap-0.5 text-ink/40" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="m12 3 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.4 6.3 20.5l1.2-6.4L2.8 9.7l6.4-.8L12 3Z" strokeLinejoin="round" />
        </svg>
      ))}
    </span>
  );
}
