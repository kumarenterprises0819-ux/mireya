import { notFound } from "next/navigation";
import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import ProductCard from "@/components/ProductCard";
import AddToCart from "@/components/AddToCart";
import { getProductBySlug, getProducts } from "@/lib/products";
import { money, CATEGORY_LABELS } from "@/lib/format";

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

  const related = (await getProducts({ category: product.category, limit: 5 })).filter((p) => p.id !== product.id).slice(0, 4);
  const onSale = product.compare_at_cents && product.compare_at_cents > product.price_cents;
  const images = product.images?.length ? product.images : [null];

  return (
    <div className="container-site py-10">
      <nav className="text-[14px] text-ink/60">
        <Link href="/shop" className="hover:text-rose">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <Link href={`/shop?c=${product.category}`} className="hover:text-rose">
          {CATEGORY_LABELS[product.category]}
        </Link>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Gallery */}
        <div className="grid gap-4 sm:grid-cols-2">
          {images.map((src, i) => (
            <ProductImage
              key={i}
              src={src}
              alt={`${product.name} ${i + 1}`}
              priority={i === 0}
              sizes="(min-width: 1024px) 30vw, 50vw"
              className={i === 0 && images.length > 1 ? "sm:col-span-2" : ""}
            />
          ))}
        </div>

        {/* Buy panel */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h1 className="font-display text-4xl tracking-tightest sm:text-5xl">{product.name}</h1>
          {product.color && <p className="mt-2 text-ink/60">{product.color}</p>}
          <p className="mt-4 text-2xl">
            {onSale && <span className="mr-3 text-ink/40 line-through">{money(product.compare_at_cents!)}</span>}
            {money(product.price_cents)}
          </p>

          <div className="mt-8">
            <AddToCart product={product} />
          </div>

          {product.description && <p className="mt-8 text-[15px] leading-relaxed text-ink/80">{product.description}</p>}

          {product.details && product.details.length > 0 && (
            <ul className="mt-6 space-y-2 border-t border-ink/10 pt-6 text-[15px] text-ink/75">
              {product.details.map((d, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 rounded-2xl bg-petal p-5 text-[14px] text-ink/75">
            <p>Free US shipping over $75. 30-day exchanges on unworn items with tags and hygiene liner intact.</p>
            <Link href="/policies/shipping-returns" className="mt-2 inline-block underline underline-offset-4 hover:text-rose">
              Shipping and returns
            </Link>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="font-display text-3xl tracking-tightest sm:text-4xl">Goes with</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
