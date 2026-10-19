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
      <div className="rounded-2xl bg-petal p-5 text-[15px]">
        This style is sold out right now. Join the list below and we&apos;ll tell you when it&apos;s back.
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-[15px]">Size{selected ? `: ${selected.size}` : ""}</p>
        <a href="/size-guide" className="text-[14px] underline underline-offset-4 hover:text-rose">
          Size guide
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
                "min-w-[52px] rounded-full border px-4 py-2 text-[14px] transition-colors",
                active ? "border-ink bg-ink text-porcelain" : "border-ink/20 hover:border-ink",
                out ? "cursor-not-allowed text-ink/30 line-through" : "",
              ].join(" ")}
            >
              {v.size}
            </button>
          );
        })}
      </div>
      {selected && selected.stock <= 3 && (
        <p className="mt-2 text-[13px] text-rose-deep">Only {selected.stock} left in this size.</p>
      )}
      {error && <p className="mt-2 text-[14px] text-rose-deep">{error}</p>}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={handleAdd} className="btn-primary flex-1 py-4 text-base">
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
          className="btn-outline flex-1 py-4 text-base"
        >
          Buy now
        </button>
      </div>
    </div>
  );
}
