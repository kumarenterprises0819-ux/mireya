"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import type { ProductWithVariants } from "@/lib/types";

export default function AddToCart({ product }: { product: ProductWithVariants }) {
  const router = useRouter();
  const add = useCart((s) => s.add);
  const inStock = product.variants.filter((v) => v.stock > 0);
  const [variantId, setVariantId] = useState<string | null>(inStock.length === 1 ? inStock[0].id : null);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selected = product.variants.find((v) => v.id === variantId);

  function handleAdd() {
    if (!selected) {
      setError("Pick a size first.");
      return;
    }
    setError(null);
    add({
      variantId: selected.id,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      size: selected.size,
      color: product.color,
      priceCents: product.price_cents,
      image: product.images?.[0] ?? null,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }

  if (product.variants.length === 0 || inStock.length === 0) {
    return (
      <div className="rounded-md bg-petal p-5 font-detail text-[15px]">
        This style is sold out right now. Join the list below and we&apos;ll tell you when it&apos;s back.
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="font-detail text-[15px] font-semibold">
          Size{selected ? <span className="font-medium">: {selected.size}</span> : ""}
        </p>
        <a href="/size-guide" className="font-detail text-[14px] font-semibold underline underline-offset-2 hover:text-rose">
          Size Guide
        </a>
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
        {product.variants.map((v) => {
          const out = v.stock <= 0;
          const active = v.id === variantId;
          return (
            <button
              key={v.id}
              type="button"
              role="radio"
              aria-checked={active}
              disabled={out}
              onClick={() => {
                setVariantId(v.id);
                setError(null);
              }}
              className={[
                "h-12 min-w-[52px] rounded-md border px-3 font-detail text-[14px] font-semibold transition-colors",
                active ? "border-ink bg-ink text-white" : "border-ink/25 bg-white hover:border-ink",
                out ? "cursor-not-allowed text-ink/30 line-through" : "",
              ].join(" ")}
            >
              {v.size}
            </button>
          );
        })}
      </div>
      {selected && selected.stock <= 3 && (
        <p className="mt-2 font-detail text-[13px] font-semibold text-rose">Only {selected.stock} left in this size.</p>
      )}
      {error && <p className="mt-2 text-[14px] text-rose-deep">{error}</p>}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={handleAdd} className="flex-1 rounded-md bg-ink py-4 font-detail text-[16px] font-semibold uppercase tracking-wide text-white transition-colors hover:bg-wine">
          {added ? "Added to bag" : "Add to bag"}
        </button>
        <button
          type="button"
          onClick={() => {
            if (!selected) {
              setError("Pick a size first.");
              return;
            }
            handleAdd();
            router.push("/cart");
          }}
          className="flex-1 rounded-md border border-ink py-4 font-detail text-[16px] font-semibold uppercase tracking-wide transition-colors hover:bg-petal"
        >
          Buy now
        </button>
      </div>
    </div>
  );
}
