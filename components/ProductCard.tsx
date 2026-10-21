import Link from "next/link";
import ProductImage from "./ProductImage";
import { money, CATEGORY_LABELS, swatchHex } from "@/lib/format";
import type { Product } from "@/lib/types";

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const onSale = !!product.compare_at_cents && product.compare_at_cents > product.price_cents;
  const pct = onSale ? Math.round((1 - product.price_cents / product.compare_at_cents!) * 100) : 0;

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative">
        <ProductImage src={product.images?.[0]} alt={product.name} priority={priority} />
        {product.images?.[1] && (
          <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
            <ProductImage src={product.images[1]} alt="" />
          </div>
        )}
        {onSale && (
          <span className="absolute right-0 top-3 bg-rose px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-white">
            Sale
          </span>
        )}
      </div>

      <div className="mt-3 space-y-1">
        {product.color && (
          <span className="flex items-center gap-1.5 text-[12px] text-ink/60">
            <span
              className="inline-block h-3 w-3 rounded-full border border-ink/15"
              style={{ background: swatchHex(product.color) }}
              aria-hidden
            />
            {product.color}
          </span>
        )}
        <p className="text-[14px] font-medium leading-snug group-hover:text-rose transition-colors">{product.name}</p>
        <p className="text-[12px] text-ink/55">{CATEGORY_LABELS[product.category]}</p>
        <p className="text-[14px]">
          <span className={onSale ? "text-rose font-medium" : ""}>{money(product.price_cents)}</span>
          {onSale && <span className="ml-2 text-ink/40 line-through">{money(product.compare_at_cents!)}</span>}
        </p>
        {onSale && <p className="text-[12px] text-rose">Up to {pct}% off</p>}
      </div>
    </Link>
  );
}
