"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";
import { promoBar } from "@/lib/home";

export const NAV = [
  { href: "/shop?f=sale", label: "Sale", accent: true },
  { href: "/shop?f=new", label: "New" },
  { href: "/shop?f=best", label: "Best sellers" },
  { href: "/shop?c=bras", label: "Bras" },
  { href: "/shop?c=bottoms", label: "Panties" },
  { href: "/shop?c=sets", label: "Lingerie & sets" },
  { href: "/shop?c=sleepwear", label: "Sleep & lounge" },
  { href: "/size-guide", label: "Fit guide" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const count = useCart((s) => s.items.reduce((n, i) => n + i.qty, 0));
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-40 bg-porcelain/95 backdrop-blur">
      {/* Promo bar */}
      <div className="bg-wine text-petal">
        <div className="container-site flex h-9 items-center justify-center gap-3 text-[13px]">
          <span>{promoBar.text}</span>
          <Link href={promoBar.href} className="underline underline-offset-2 hover:text-white">
            {promoBar.linkLabel}
          </Link>
        </div>
      </div>

      {/* Main row */}
      <div className="border-b border-ink/10">
        <div className="container-site grid h-16 grid-cols-[1fr_auto_1fr] items-center">
          <div className="flex items-center gap-4">
            <button
              className="-ml-2 p-2 md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="mb-[5px] block h-[1.5px] w-5 bg-ink" />
              <span className="mb-[5px] block h-[1.5px] w-5 bg-ink" />
              <span className="block h-[1.5px] w-5 bg-ink" />
            </button>
            <nav className="hidden items-center gap-6 text-[14px] md:flex">
              <Link href="/shop" className="hover:text-rose">
                Shop
              </Link>
              <Link href="/about" className="hover:text-rose">
                About
              </Link>
            </nav>
          </div>

          <Link href="/" className="font-display text-[30px] italic leading-none text-rose tracking-tightest">
            mireya
          </Link>

          <div className="flex items-center justify-end gap-4">
            <Link href="/shop" aria-label="Search" className="hidden p-1 hover:text-rose sm:block">
              <SearchIcon />
            </Link>
            <Link href="/cart" aria-label="Bag" className="relative p-1 hover:text-rose">
              <BagIcon />
              {mounted && count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-rose px-1 text-[10px] text-white">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Category row (desktop) */}
      <nav className="hidden border-b border-ink/10 md:block">
        <div className="container-site flex h-11 items-center justify-center gap-8 text-[14px]">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={`hover:text-rose ${n.accent ? "text-rose" : ""}`}>
              {n.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <nav className="flex flex-col gap-4 border-b border-ink/10 bg-porcelain px-5 py-5 text-lg md:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={n.accent ? "text-rose" : ""}>
              {n.label}
            </Link>
          ))}
          <Link href="/about" className="text-ink/60">
            About Mireya
          </Link>
        </nav>
      )}
    </header>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M6 8h12l1 12H5L6 8Z" strokeLinejoin="round" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
    </svg>
  );
}
