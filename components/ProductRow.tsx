import Link from "next/link";
import ProductCard from "./ProductCard";
import type { Product } from "@/lib/types";

/** A horizontally scrolling row of products with a heading, as on the home page. */
export default function ProductRow({
  title,
  sub,
  products,
  href,
  cta = "Shop all",
}: {
  title: string;
  sub?: string;
  products: Product[];
  href?: string;
  cta?: string;
}) {
  if (products.length === 0) return null;
  return (
    <section className="py-12">
      <div className="container-site text-center">
        <h2 className="font-display text-4xl italic text-rose sm:text-5xl">{title}</h2>
        {sub && <p className="mt-2 text-[15px] text-ink/65">{sub}</p>}
      </div>
      <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 [scrollbar-width:thin] lg:mx-auto lg:max-w-site">
        {products.map((p, i) => (
          <div key={p.id} className="w-[62vw] shrink-0 snap-start sm:w-[38vw] lg:w-[calc((100%-4rem)/5)]">
            <ProductCard product={p} priority={i < 2} />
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
