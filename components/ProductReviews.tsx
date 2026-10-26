"use client";

import { useState } from "react";

export type ProductReview = { name: string; date: string; size?: string; rating: number; title: string; body: string; fit?: string; recommends?: boolean };

/**
 * Reviews block under the product: petal summary band (score, bars, overall fit),
 * filter + list with pagination. Shows an "not reviewed yet" band when empty.
 */
export default function ProductReviews({ reviews, productName }: { reviews: ProductReview[]; productName: string }) {
  const [filter, setFilter] = useState<number | 0>(0);
  const [page, setPage] = useState(1);
  const PER = 10;

  const total = reviews.length;
  if (total === 0) {
    return (
      <section className="mt-16 rounded-lg bg-petal px-6 py-12 text-center sm:rounded-2xl lg:mt-20">
        <Stars n={0} size={16} className="justify-center text-ink/40" />
        <p className="mt-3 font-heading text-[32px] italic font-normal leading-tight tracking-heading text-rose sm:text-[40px]">This product has not been reviewed yet!</p>
        <p className="mt-2 font-detail text-[14px] font-medium text-ink/70">Be the first to rate {productName} and write a review.</p>
        <a href="mailto:hello@mireya.com?subject=Review" className="mt-6 inline-block rounded-md border border-ink bg-white px-7 py-3 font-detail text-[14px] font-normal uppercase tracking-[0.06em] transition-colors hover:bg-ink hover:text-white">
          Write a review
        </a>
      </section>
    );
  }

  const avg = reviews.reduce((s, r) => s + r.rating, 0) / total;
  const counts = [5, 4, 3, 2, 1].map((n) => ({ n, c: reviews.filter((r) => r.rating === n).length }));
  const recommend = Math.round((reviews.filter((r) => r.recommends !== false).length / total) * 100);
  const fits = reviews.map((r) => r.fit).filter(Boolean) as string[];
  const fitMode = fits.length ? fits.sort((a, b) => fits.filter((v) => v === a).length - fits.filter((v) => v === b).length).pop() : "True to size";

  const list = filter ? reviews.filter((r) => r.rating === filter) : reviews;
  const pages = Math.max(1, Math.ceil(list.length / PER));
  const shown = list.slice((page - 1) * PER, page * PER);

  return (
    <section className="mt-16 lg:mt-20">
      {/* Summary band */}
      <div className="grid gap-10 rounded-lg bg-petal px-8 py-12 sm:rounded-2xl lg:grid-cols-[1fr_1.4fr_1fr] lg:gap-16 lg:px-16 lg:py-16">
        <div>
          <h2 className="font-heading text-[36px] italic font-normal leading-none tracking-heading text-rose sm:text-[44px]">Customer Reviews</h2>
          <div className="mt-6 flex items-center gap-4">
            <p className="font-didot text-[34px] leading-none text-rose">
              {avg.toFixed(1)}
              <span className="text-[22px]">/5</span>
            </p>
            <Stars n={avg} size={18} className="text-ink" />
          </div>
          <p className="mt-2 font-heading text-[16px] font-medium text-rose">Based on {total} reviews</p>
          <a href="mailto:hello@mireya.com?subject=Review" className="mt-7 inline-block rounded-md border border-ink bg-white px-7 py-3 font-detail text-[14px] font-normal uppercase tracking-[0.06em] transition-colors hover:bg-ink hover:text-white">
            Write a review
          </a>
        </div>
        <div className="space-y-3 self-center">
          {counts.map(({ n, c }) => (
            <button key={n} type="button" onClick={() => { setFilter(filter === n ? 0 : n); setPage(1); }} className={`grid w-full grid-cols-[64px_1fr_56px] items-center gap-4 font-detail text-[14px] font-medium ${filter === n ? "text-rose" : ""}`}>
              <span className="text-left">{n} {n === 1 ? "star" : "stars"}</span>
              <span className="h-[3px] rounded-full bg-white">
                <span className="block h-full rounded-full bg-ink" style={{ width: `${(c / total) * 100}%` }} />
              </span>
              <span className="text-right">{((c / total) * 100).toFixed(1)}%</span>
            </button>
          ))}
        </div>
        <div className="text-center lg:self-center">
          <p className="font-heading text-[26px] font-medium tracking-heading text-rose">Overall Fit</p>
          <p className="mt-2 font-heading text-[17px] font-medium text-rose">{fitMode}</p>
          <p className="mt-7 font-detail text-[16px] font-bold">{recommend}%</p>
          <p className="font-detail text-[14px] font-semibold">of customers recommended this product</p>
        </div>
      </div>

      {/* Filter + list */}
      <div className="mt-6 flex flex-wrap items-center gap-3 px-2 lg:px-10">
        <label className="flex items-center gap-2 rounded-md border border-ink/20 bg-white px-3 py-2 font-detail text-[14px] font-medium">
          Filter:
          <select value={filter} onChange={(e) => { setFilter(Number(e.target.value)); setPage(1); }} className="bg-transparent font-semibold focus:outline-none">
            <option value={0}>Select rating</option>
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>{n} stars</option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-2 px-2 font-detail text-[13px] font-medium text-ink/60 lg:px-10">
        Showing {list.length ? (page - 1) * PER + 1 : 0}–{Math.min(page * PER, list.length)} of {list.length} reviews
      </p>

      <ul className="mt-5 divide-y divide-ink/15 border-t border-ink/15">
        {shown.map((r, i) => (
          <li key={i} className="grid gap-3 py-8 lg:grid-cols-[1fr_2.2fr] lg:gap-10 lg:px-10">
            <div>
              <p className="font-heading text-[24px] italic font-normal leading-tight tracking-heading text-rose">{r.name}</p>
              <p className="mt-1 font-heading text-[15px] font-medium text-rose">
                {r.date}
                {r.size ? <span className="text-ink/40"> | </span> : null}
                {r.size ? `Purchased for: ${r.size}` : ""}
              </p>
              {r.recommends !== false && (
                <p className="mt-2 flex items-center gap-1.5 font-heading text-[14px] font-medium text-rose">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M7 11v9H4v-9h3Zm3 9h7.5a2 2 0 0 0 2-1.6l1.2-6A2 2 0 0 0 18.7 10H14l.7-3.5A2 2 0 0 0 12.8 4L10 11v9Z" strokeLinejoin="round" /></svg>
                  Recommends this product
                </p>
              )}
            </div>
            <div>
              <Stars n={r.rating} size={15} className="text-ink" />
              <p className="mt-2 font-heading text-[20px] font-medium leading-tight tracking-heading text-rose">{r.title}</p>
              <p className="mt-2 font-heading text-[16px] font-normal leading-relaxed text-rose/90">{r.body}</p>
              {r.fit && (
                <p className="mt-2 font-heading text-[15px] font-medium text-rose">
                  Fit: <span className="font-semibold">{r.fit}</span>
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>

      {pages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2 font-heading text-[18px] italic font-medium">
          <button type="button" disabled={page === 1} onClick={() => setPage(page - 1)} aria-label="Previous" className="grid h-9 w-9 place-items-center disabled:opacity-30">‹</button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button key={n} type="button" onClick={() => setPage(n)} className={`grid h-9 w-9 place-items-center rounded border ${n === page ? "border-ink text-rose" : "border-ink/20 text-rose/70 hover:border-rose"}`}>
              {n}
            </button>
          ))}
          <button type="button" disabled={page === pages} onClick={() => setPage(page + 1)} aria-label="Next" className="grid h-9 w-9 place-items-center disabled:opacity-30">›</button>
        </div>
      )}
    </section>
  );
}

export function Stars({ n, size = 13, className = "" }: { n: number; size?: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={i <= Math.round(n) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="m12 3 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.4 6.3 20.5l1.2-6.4L2.8 9.7l6.4-.8L12 3Z" strokeLinejoin="round" />
        </svg>
      ))}
    </span>
  );
}
