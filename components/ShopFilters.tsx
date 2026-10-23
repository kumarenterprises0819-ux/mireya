"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type FilterGroup = { key: string; label: string; options: { label: string; value: string }[] };

/**
 * "Filter by: Color | Product type   Sort by: Recommended v"
 * Each chip opens a small menu; picking an option changes the URL (?color=..., ?c=..., ?sort=...).
 */
export default function ShopFilters({
  groups,
  current,
  sortOptions,
  count,
}: {
  groups: FilterGroup[];
  current: Record<string, string | undefined>;
  sortOptions: { label: string; value: string }[];
  count: number;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const hrefWith = (key: string, value: string | null) => {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(current)) if (v && k !== key) q.set(k, v);
    if (value) q.set(key, value);
    const s = q.toString();
    return s ? `/shop?${s}` : "/shop";
  };

  const sortLabel = sortOptions.find((o) => o.value === (current.sort ?? sortOptions[0].value))?.label ?? sortOptions[0].label;

  return (
    <div ref={ref} className="font-detail">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[15px] font-semibold">Filter by:</span>
          {groups.map((g) => {
            const activeOpt = g.options.find((o) => o.value === current[g.key]);
            return (
              <div key={g.key} className="relative">
                <button
                  type="button"
                  onClick={() => setOpen(open === g.key ? null : g.key)}
                  className={`rounded-md border px-3 py-2 text-[14px] font-semibold transition-colors ${
                    activeOpt || open === g.key ? "border-ink bg-ink text-white" : "border-ink/25 bg-white hover:border-ink"
                  }`}
                >
                  {activeOpt ? `${g.label}: ${activeOpt.label}` : g.label}
                </button>
                {open === g.key && (
                  <Menu>
                    <MenuLink href={hrefWith(g.key, null)} active={!activeOpt} onClick={() => setOpen(null)}>
                      All
                    </MenuLink>
                    {g.options.map((o) => (
                      <MenuLink key={o.value} href={hrefWith(g.key, o.value)} active={o.value === current[g.key]} onClick={() => setOpen(null)}>
                        {o.label}
                      </MenuLink>
                    ))}
                  </Menu>
                )}
              </div>
            );
          })}
        </div>

        <div className="relative flex items-center gap-2">
          <span className="text-[15px] text-ink/70">Sort by:</span>
          <button
            type="button"
            onClick={() => setOpen(open === "sort" ? null : "sort")}
            className="flex min-w-[180px] items-center justify-between gap-3 rounded-md border border-ink/25 bg-white px-3 py-2 text-[14px] font-semibold hover:border-ink"
          >
            {sortLabel}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`transition-transform ${open === "sort" ? "rotate-180" : ""}`} aria-hidden>
              <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {open === "sort" && (
            <Menu right>
              {sortOptions.map((o) => (
                <MenuLink key={o.value} href={hrefWith("sort", o.value === sortOptions[0].value ? null : o.value)} active={o.value === (current.sort ?? sortOptions[0].value)} onClick={() => setOpen(null)}>
                  {o.label}
                </MenuLink>
              ))}
            </Menu>
          )}
        </div>
      </div>
      <p className="mt-4 text-[14px] font-medium text-ink/80">
        {count} {count === 1 ? "style" : "styles"} found
      </p>
    </div>
  );
}

function Menu({ children, right = false }: { children: React.ReactNode; right?: boolean }) {
  return (
    <div className={`absolute top-full z-30 mt-1 min-w-[200px] rounded-md border border-ink/15 bg-porcelain py-1.5 shadow-[0_16px_32px_-16px_rgba(28,16,23,0.35)] ${right ? "right-0" : "left-0"}`}>
      {children}
    </div>
  );
}

function MenuLink({ href, active, onClick, children }: { href: string; active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <Link href={href} onClick={onClick} className={`block px-4 py-2 text-[14px] hover:bg-petal ${active ? "font-semibold text-rose" : "font-medium"}`}>
      {children}
    </Link>
  );
}
