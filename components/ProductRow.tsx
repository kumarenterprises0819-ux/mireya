import Link from "next/link";
import ProductCard from "./ProductCard";
import type { Product } from "@/lib/types";

/** A horizontally scrolling row of products with a heading, as on the home page. */
export default function ProductRow({
  title,
  sub,
  products,
  siblings,
  href,
  cta = "Shop all",
}: {
  title: string;
  sub?: string;
  products: Product[];
  /** The full catalog, used to find other colors of the same style for the swatches. */
  siblings?: Product[];
  href?: string;
  cta?: string;
}) {
  if (products.length === 0) return null;
  const pool = siblings ?? products;
  const colorsFor = (p: Product) => pool.filter((x) => x.name === p.name && x.category === p.category);
  // Show one card per style (not one per color), keeping the row's own order.
  const seen = new Set<string>();
  const styles = products.filter((p) => {
    const key = `${p.category}:${p.name}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return (
    <section className="py-12">
      <div className="container-site text-center">
        <h2 className="section-title">{title}</h2>
        {sub && <p className="mt-2 text-[15px] text-ink/65">{sub}</p>}
      </div>
      <div className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 scroll-pl-4 sm:gap-4 sm:px-6 sm:scroll-pl-6 [scrollbar-width:thin] lg:mx-auto lg:max-w-site lg:px-8 lg:scroll-pl-8">
        {styles.map((p, i) => (
          <div key={p.id} className="w-[72vw] shrink-0 snap-start sm:w-[42vw] lg:w-[calc((100%-3rem)/4)]">
            <ProductCard product={p} colors={colorsFor(p)} priority={i < 2} />
          </div>
        ))}
      </div>
      {href && (
        <div className="mt-2 text-center">
          <Link href={href} className="text-[14px] underline underline-offset-4 hover:text-rose">
            {cta}
          </Link>
        </div>
      )}
    </section>
  );
}
