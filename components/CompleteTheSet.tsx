"use client";

import Link from "next/link";
import { useState } from "react";
import ProductImage from "./ProductImage";
import { useBagDrawer, useCart } from "@/lib/cart";
import { money } from "@/lib/format";
import type { ProductWithVariants } from "@/lib/types";

/** "Complete the set" cards with a "+ Add item" that opens a size row and adds straight to the bag. */
export default function CompleteTheSet({ products }: { products: ProductWithVariants[] }) {
  const add = useCart((s) => s.add);
  const show = useBagDrawer((s) => s.show);
  const [picking, setPicking] = useState<string | null>(null);

  if (products.length === 0) return null;

  const addItem = (p: ProductWithVariants, variantId: string) => {
    const v = p.variants.find((x) => x.id === variantId)!;
    const item = {
      variantId: v.id,
      productId: p.id,
      slug: p.slug,
      name: p.name,
      size: v.size,
      color: p.color,
      priceCents: p.price_cents,
      compareAtCents: p.compare_at_cents,
      image: p.images?.[0] ?? null,
    };
    add(item);
    show({ ...item, qty: 1 });
    setPicking(null);
  };

  return (
    <div className="mt-9">
      <p className="flex items-center gap-3 font-heading text-[22px] italic font-normal tracking-heading text-rose">
        <span className="h-px flex-1 bg-ink/15" />
        Complete the set
        <span className="h-px flex-1 bg-ink/15" />
      </p>
      <div className="mt-3 rounded-md bg-petal px-4 py-2.5">
        <p className="font-heading text-[20px] italic font-medium leading-none tracking-heading text-rose">Free US shipping over $75</p>
        <p className="mt-1 font-detail text-[12px] font-medium text-ink/70">Start adding items to unlock the offer</p>
      </div>
      <div className="-mx-1 mt-4 flex gap-3 overflow-x-auto px-1 pb-2 snap-x scroll-pl-1">
        {products.map((p) => {
          const onSale = !!p.compare_at_cents && p.compare_at_cents > p.price_cents;
          const pct = onSale ? Math.round((1 - p.price_cents / p.compare_at_cents!) * 100) : 0;
          const inStock = p.variants.filter((v) => v.stock > 0);
          const open = picking === p.id;
          return (
            <div key={p.id} className="w-[46%] shrink-0 snap-start rounded-lg border border-ink/10 bg-white sm:w-[40%]">
              <Link href={`/product/${p.slug}`}>
                <ProductImage src={p.images?.[0]} alt={p.name} sizes="20vw" className="!rounded-b-none !rounded-t-lg" />
              </Link>
              <div className="px-3 py-3 font-detail">
                <Link href={`/product/${p.slug}`} className="block truncate font-heading text-[16px] font-semibold tracking-heading text-rose hover:text-rose-deep">
                  {p.name}
                </Link>
                <p className="mt-1 text-[15px] font-semibold text-rose">
                  {money(p.price_cents)}
                  {onSale && <span className="ml-1.5 text-[12px] font-medium text-ink/45 line-through">{money(p.compare_at_cents!)}</span>}
                </p>
                {onSale && <p className="text-[12px] font-semibold text-rose">Up to {pct}% off</p>}

                {open ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {inStock.map((v) => (
                      <button key={v.id} type="button" onClick={() => addItem(p, v.id)} className="rounded border border-ink/25 bg-white px-2 py-1 text-[12px] font-semibold hover:border-ink hover:bg-petal">
                        {v.size}
                      </button>
                    ))}
                    {inStock.length === 0 && <span className="text-[12px] text-ink/60">Sold out</span>}
                  </div>
                ) : (
                  <button type="button" onClick={() => setPicking(p.id)} className="mt-3 flex items-center gap-1 text-[13px] font-semibold underline-offset-2 hover:text-rose hover:underline">
                    <span className="text-[16px] leading-none">+</span> Add item
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
