"use client";

import { useState } from "react";
import { useBagDrawer, useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";
import type { ProductWithVariants } from "@/lib/types";

/** "34C" -> { band: "34", cup: "C" }; anything else (XS, M, 2X) -> null */
const BRA = /^(\d{2})([A-Z]{1,4})$/i;
function splitBra(size: string) {
  const m = size.trim().toUpperCase().match(BRA);
  return m ? { band: m[1], cup: m[2] } : null;
}
const CUP_ORDER = ["AA", "A", "B", "C", "D", "DD", "DDD", "E", "F", "G", "H"];

export default function AddToCart({ product }: { product: ProductWithVariants }) {
  const add = useCart((s) => s.add);
  const showDrawer = useBagDrawer((s) => s.show);
  const saved = useWishlist((s) => s.ids.includes(product.id));
  const toggleSaved = useWishlist((s) => s.toggle);
  const inStock = product.variants.filter((v) => v.stock > 0);
  const [variantId, setVariantId] = useState<string | null>(inStock.length === 1 ? inStock[0].id : null);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selected = product.variants.find((v) => v.id === variantId);

  // Bra sizing (band + cup) if every size looks like "34C"
  const isTop = product.category === "bras" || product.category === "bralettes";
  const isBra = product.variants.length > 0 && product.variants.every((v) => splitBra(v.size));
  const bands = isBra ? Array.from(new Set(product.variants.map((v) => splitBra(v.size)!.band))).sort((a, b) => +a - +b) : [];
  const cups = isBra
    ? Array.from(new Set(product.variants.map((v) => splitBra(v.size)!.cup))).sort((a, b) => CUP_ORDER.indexOf(a) - CUP_ORDER.indexOf(b))
    : [];
  const [band, setBand] = useState<string | null>(selected ? splitBra(selected.size)?.band ?? null : null);
  const [cup, setCup] = useState<string | null>(selected ? splitBra(selected.size)?.cup ?? null : null);
  const variantFor = (b: string | null, c: string | null) =>
    b && c ? product.variants.find((v) => v.size.toUpperCase() === `${b}${c}`) ?? null : null;
  const bandAvailable = (b: string) => product.variants.some((v) => splitBra(v.size)!.band === b && v.stock > 0 && (!cup || splitBra(v.size)!.cup === cup));
  const cupAvailable = (c: string) => product.variants.some((v) => splitBra(v.size)!.cup === c && v.stock > 0 && (!band || splitBra(v.size)!.band === band));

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
      compareAtCents: product.compare_at_cents,
      image: product.images?.[0] ?? null,
    });
    showDrawer({
      variantId: selected.id,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      size: selected.size,
      color: product.color,
      priceCents: product.price_cents,
      compareAtCents: product.compare_at_cents,
      image: product.images?.[0] ?? null,
      qty: 1,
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
      {isBra ? (
        <>
          <div className="flex items-center justify-between">
            <p className="font-heading text-[18px] font-medium tracking-heading text-rose">Band Size{band ? <span className="font-medium">: {band}</span> : ""}</p>
            <a href="/size-guide" className="font-heading text-[17px] font-medium tracking-heading text-rose underline-offset-2 hover:underline">
              Size Guide
            </a>
          </div>
          <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Band size">
            {bands.map((b) => (
              <SizeBox
                key={b}
                label={b}
                active={b === band}
                out={!bandAvailable(b)}
                onClick={() => {
                  setBand(b);
                  setError(null);
                  const v = variantFor(b, cup);
                  setVariantId(v && v.stock > 0 ? v.id : null);
                }}
              />
            ))}
          </div>
          <p className="mt-5 font-heading text-[18px] font-medium tracking-heading text-rose">Cup Size{cup ? <span className="font-medium">: {cup}</span> : ""}</p>
          <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Cup size">
            {cups.map((c) => (
              <SizeBox
                key={c}
                label={c}
                active={c === cup}
                out={!cupAvailable(c)}
                onClick={() => {
                  setCup(c);
                  setError(null);
                  const v = variantFor(band, c);
                  setVariantId(v && v.stock > 0 ? v.id : null);
                }}
              />
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <p className="font-heading text-[18px] font-medium tracking-heading text-rose">
              Size{selected ? <span className="font-medium">: {selected.size}</span> : ""}
            </p>
            <a href="/size-guide" className="font-heading text-[17px] font-medium tracking-heading text-rose underline-offset-2 hover:underline">
              Size Guide
            </a>
          </div>
          <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
            {product.variants.map((v) => (
              <SizeBox
                key={v.id}
                label={v.size}
                active={v.id === variantId}
                out={v.stock <= 0}
                onClick={() => {
                  setVariantId(v.id);
                  setError(null);
                }}
              />
            ))}
          </div>
        </>
      )}
      {selected && selected.stock <= 3 && (
        <p className="mt-2 font-detail text-[13px] font-semibold text-rose">Only {selected.stock} left in this size.</p>
      )}
      {error && <p className="mt-2 text-[14px] text-rose-deep">{error}</p>}

      <div className="mt-6 flex gap-3">
        <button type="button" onClick={handleAdd} className="flex-1 rounded-md bg-ink py-4 font-detail text-[15px] font-normal uppercase tracking-[0.06em] text-white transition-colors hover:bg-wine">
          {added ? "Added to bag" : isTop ? "Add top only" : "Add to bag"}
        </button>
        <button
          type="button"
          onClick={() => toggleSaved(product.id)}
          aria-pressed={saved}
          aria-label={saved ? "Remove from favorites" : "Save to favorites"}
          className={`grid w-14 shrink-0 place-items-center rounded-md border transition-colors ${saved ? "border-rose bg-rose text-white" : "border-ink hover:bg-petal"}`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function SizeBox({ label, active, out, onClick }: { label: string; active: boolean; out: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      disabled={out}
      onClick={onClick}
      className={[
        "relative h-12 min-w-[52px] rounded-md border px-3 font-detail text-[14px] font-semibold transition-colors",
        active ? "border-ink bg-ink text-white" : "border-ink/25 bg-white hover:border-ink",
        out ? "cursor-not-allowed text-ink/30" : "",
      ].join(" ")}
    >
      {label}
      {out && <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top_right,transparent_calc(50%-0.5px),rgba(28,16,23,0.35),transparent_calc(50%+0.5px))]" aria-hidden />}
    </button>
  );
}
