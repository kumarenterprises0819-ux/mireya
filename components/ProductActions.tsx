"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { toggleProduct, duplicateProduct, deleteProduct } from "@/app/admin/actions";

/** The ⋮ menu on each inventory row: edit, photos, copy, feature, hide, delete. */
export default function ProductActions({ id, slug, active, featured }: { id: string; slug: string; active: boolean; featured: boolean }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const item = "block w-full px-4 py-2.5 text-left text-[13px] font-medium hover:bg-porcelain hover:text-rose";

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        aria-label="More actions"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="grid h-9 w-9 place-items-center rounded-md border border-ink/20 bg-white text-ink hover:border-rose hover:text-rose"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <circle cx="12" cy="5" r="2" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="12" cy="19" r="2" />
        </svg>
      </button>
      <div
        className={`absolute right-0 top-full z-20 mt-1 w-56 origin-top-right overflow-hidden rounded-xl border border-ink/10 bg-white py-1 shadow-[0_10px_30px_-8px_rgba(28,16,23,0.25)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
        }`}
      >
        <Link href={`/admin/products/${id}`} className={item}>
          Edit listing
        </Link>
        <Link href={`/admin/products/${id}#photos`} className={item}>
          Manage photos
        </Link>
        <Link href={`/admin/products/${id}#stock`} className={item}>
          Update stock
        </Link>
        <Link href={`/product/${slug}`} target="_blank" className={item}>
          View on store ↗
        </Link>
        <div className="my-1 border-t border-ink/10" />
        <form action={duplicateProduct}>
          <input type="hidden" name="id" value={id} />
          <button className={item}>Copy listing</button>
        </form>
        <form action={toggleProduct}>
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="field" value="featured" />
          <input type="hidden" name="value" value={String(!featured)} />
          <button className={item}>{featured ? "Remove from home page" : "Feature on home page"}</button>
        </form>
        <form action={toggleProduct}>
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="field" value="active" />
          <input type="hidden" name="value" value={String(!active)} />
          <button className={item}>{active ? "Hide from store" : "Show on store"}</button>
        </form>
        <div className="my-1 border-t border-ink/10" />
        <form
          action={deleteProduct}
          onSubmit={(e) => {
            if (!confirm("Delete this listing? This cannot be undone.")) e.preventDefault();
          }}
        >
          <input type="hidden" name="id" value={id} />
          <button className={`${item} text-rose hover:bg-rose hover:text-white`}>Delete listing</button>
        </form>
      </div>
    </div>
  );
}
