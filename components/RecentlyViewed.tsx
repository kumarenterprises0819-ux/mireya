"use client";

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import type { Product } from "@/lib/types";

const KEY = "mireya-recent";

/** Remembers the last 8 products opened (per browser) and shows them, excluding the current one. */
export default function RecentlyViewed({ current, pool }: { current: Product; pool: Product[] }) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const prev: string[] = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      setIds(prev.filter((id) => id !== current.id));
      localStorage.setItem(KEY, JSON.stringify([current.id, ...prev.filter((id) => id !== current.id)].slice(0, 8)));
    } catch {}
  }, [current.id]);

  const items = ids.map((id) => pool.find((p) => p.id === id)).filter(Boolean) as Product[];
  if (items.length === 0) return null;

  return (
    <section className="mt-16 px-4 lg:mt-20 lg:px-0">
      <h2 className="font-heading text-[24px] font-bold leading-none tracking-heading text-rose sm:text-[28px]">Recently Viewed</h2>
      <div className="-mx-4 mt-4 flex gap-3 overflow-x-auto px-4 pb-2 snap-x scroll-pl-4 lg:mx-0 lg:px-0 lg:scroll-pl-0 lg:gap-4">
        {items.map((p) => (
          <div key={p.id} className="w-[46vw] shrink-0 snap-start sm:w-[32vw] lg:w-[calc((100%-4rem)/5)]">
            <ProductCard product={p} colors={pool.filter((x) => x.name === p.name && x.category === p.category)} />
          </div>
        ))}
      </div>
    </section>
  );
}
