"use client";

import { useState } from "react";
import type { Review } from "@/lib/reviews";

export function Stars({ n, size = 14, className = "" }: { n: number; size?: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 text-rose ${className}`} aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={i <= Math.round(n) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="m12 3 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.4 6.3 20.5l1.2-6.4L2.8 9.7l6.4-.8L12 3Z" strokeLinejoin="round" />
        </svg>
      ))}
    </span>
  );
}

export default function ReviewList({ reviews, pageSize }: { reviews: Review[]; pageSize: number }) {
  const [shown, setShown] = useState(pageSize);
  return (
    <div>
      <ul className="divide-y divide-ink/15 border-t border-ink/15">
        {reviews.slice(0, shown).map((r, i) => (
          <li key={i} className="grid gap-3 py-7 sm:grid-cols-[220px_1fr] sm:gap-8 lg:grid-cols-[320px_1fr]">
            <div className="sm:pl-6 lg:pl-12">
              <p className="font-heading text-[22px] font-semibold leading-tight tracking-heading text-rose">{r.name}</p>
              <p className="font-detail text-[13px] font-medium text-ink/60">{r.date}</p>
            </div>
            <div className="sm:pr-6">
              <Stars n={r.rating} />
              <p className="mt-1.5 font-heading text-[20px] font-semibold leading-tight tracking-heading text-ink">{r.title}</p>
              <p className="mt-1.5 max-w-3xl font-detail text-[15px] font-medium leading-relaxed text-ink/85">{r.body}</p>
            </div>
          </li>
        ))}
      </ul>
      {shown < reviews.length && (
        <div className="mt-8 text-center">
          <button type="button" onClick={() => setShown((s) => s + pageSize)} className="btn-primary rounded-md px-8 py-3.5 font-detail text-[15px] font-normal uppercase tracking-[0.06em]">
            Load more
          </button>
        </div>
      )}
    </div>
  );
}
