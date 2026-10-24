"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ImageSlot from "./ImageSlot";
import ProductCard from "./ProductCard";
import { useWishlist } from "@/lib/wishlist";
import type { Product } from "@/lib/types";

const copy = {
  title: "My Favorites",
  empty: "Start browsing and tap the heart icon to add items to your Favorites list. Then save it for later or come back whenever you’re ready.",
  cta: "Start browsing",
  href: "/",
  image: null as string | null, // wide photo under the empty state, 21:9, 2400×1029 (e.g. "/wishlist/hero.jpg")
};

export default function WishlistGrid({ heroImage = null }: { heroImage?: string | null }) {
  const ids = useWishlist((s) => s.ids);
  const [products, setProducts] = useState<Product[] | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    fetch("/api/products").then((r) => r.json()).then(setProducts).catch(() => setProducts([]));
  }, []);

  const saved = products ? ids.map((id) => products.find((p) => p.id === id)).filter(Boolean) as Product[] : [];
  const loading = !mounted || products === null;

  return (
    <div className="pb-16 lg:pb-24">
      <div className="container-site pt-4 lg:pt-6">
        <div className="rounded-lg bg-petal px-6 py-12 text-center sm:rounded-2xl">
          <h1 className="font-heading text-[34px] font-semibold tracking-heading text-rose sm:text-[44px]">{copy.title}</h1>
          {loading ? null : saved.length === 0 ? (
            <>
              <p className="mx-auto mt-4 max-w-xl font-detail text-[15px] font-medium leading-relaxed text-ink/80">{copy.empty}</p>
              <Link href={copy.href} className="mt-7 inline-block rounded-md border border-ink bg-white px-8 py-3.5 font-detail text-[15px] font-normal uppercase tracking-[0.06em] transition-colors hover:bg-ink hover:text-white">
                {copy.cta}
              </Link>
            </>
          ) : (
            <p className="mt-2 font-detail text-[15px] font-medium text-ink/70">
              {saved.length} {saved.length === 1 ? "style" : "styles"} saved
            </p>
          )}
        </div>

        {!loading && saved.length > 0 && (
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 lg:mt-10 lg:grid-cols-4 lg:gap-x-4 lg:gap-y-10">
            {saved.map((p) => (
              <ProductCard key={p.id} product={p} colors={products!.filter((x) => x.name === p.name && x.category === p.category)} />
            ))}
          </div>
        )}

        {!loading && saved.length === 0 && (
          <ImageSlot src={heroImage ?? copy.image} alt="Mireya" sizes="100vw" className="mt-4 aspect-[4/5] rounded-lg sm:aspect-[16/9] sm:rounded-2xl lg:aspect-[21/9]" />
        )}
      </div>
    </div>
  );
}
