import Link from "next/link";
import ProductImage from "./ProductImage";
import { money } from "@/lib/format";
import type { Product } from "@/lib/types";

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const onSale = product.compare_at_cents && product.compare_at_cents > product.price_cents;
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
          <span className="absolute left-3 top-3 rounded-full bg-rose px-3 py-1 text-[12px] font-medium text-white">
            Sale
          </span>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <p className="text-[15px] leading-snug group-hover:text-rose transition-colors">{product.name}</p>
          {product.color && <p className="text-[13px] text-ink/55">{product.color}</p>}
        </div>
        <p className="text-[15px] whitespace-nowrap">
          {onSale && <span className="mr-2 text-ink/40 line-through">{money(product.compare_at_cents!)}</span>}
          {money(product.price_cents)}
        </p>
      </div>
    </Link>
  );
}
