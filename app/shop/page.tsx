import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getProducts, type ProductFilter } from "@/lib/products";
import { CATEGORY_LABELS } from "@/lib/format";

export const revalidate = 60;

const FILTER_LABELS: Record<ProductFilter, string> = { sale: "Sale", new: "New arrivals", best: "Best sellers" };

type Params = { c?: string; f?: string };

export function generateMetadata({ searchParams }: { searchParams: Params }) {
  const label = searchParams.c ? CATEGORY_LABELS[searchParams.c] : searchParams.f ? FILTER_LABELS[searchParams.f as ProductFilter] : null;
  return { title: label ? `Shop ${label}` : "Shop all" };
}

export default async function ShopPage({ searchParams }: { searchParams: Params }) {
  const category = searchParams.c && CATEGORY_LABELS[searchParams.c] ? searchParams.c : undefined;
  const filter = searchParams.f && FILTER_LABELS[searchParams.f as ProductFilter] ? (searchParams.f as ProductFilter) : undefined;
  const products = await getProducts({ category, filter });

  return (
    <div className="container-site py-12">
      <h1 className="font-display text-5xl tracking-tightest sm:text-6xl">
        {category ? CATEGORY_LABELS[category] : filter ? FILTER_LABELS[filter] : "Everything"}
      </h1>

      <div className="mt-6 flex flex-wrap gap-2">
        <FilterChip href="/shop" active={!category && !filter}>
          All
        </FilterChip>
        {Object.entries(CATEGORY_LABELS).map(([c, label]) => (
          <FilterChip key={c} href={`/shop?c=${c}`} active={category === c}>
            {label}
          </FilterChip>
        ))}
        <span className="mx-1 hidden self-center text-ink/20 sm:inline">|</span>
        {(Object.keys(FILTER_LABELS) as ProductFilter[]).map((f) => (
          <FilterChip key={f} href={`/shop?f=${f}`} active={filter === f}>
            {FILTER_LABELS[f]}
          </FilterChip>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="mt-12 rounded-2xl bg-petal p-10 text-center">
          <p className="font-display text-2xl">Nothing here yet.</p>
          <p className="mt-2 text-ink/70">
            <Link href="/shop" className="underline underline-offset-4">
              Browse everything
            </Link>{" "}
            or join the list to hear about the next drop.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 4} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterChip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={[
        "rounded-full border px-4 py-2 text-[14px] transition-colors",
        active ? "border-ink bg-ink text-porcelain" : "border-ink/20 hover:border-ink",
      ].join(" ")}
    >
      {children}
    </Link>
  );
}
