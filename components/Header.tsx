"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";
import { promoBar } from "@/lib/home";
import Logo from "./Logo";

export const NAV = [
  { href: "/shop?f=sale", label: "sale" },
  { href: "/shop?f=new", label: "new" },
  { href: "/shop?f=best", label: "bestsellers" },
  { href: "/shop?c=bras", label: "bras" },
  { href: "/shop?c=sets", label: "lingerie" },
  { href: "/shop?c=sleepwear", label: "sleep & lounge" },
  { href: "/shop?c=bottoms", label: "panties" },
  { href: "/shop?c=swim", label: "swim" },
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
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-porcelain/95 backdrop-blur">
      {/* Promo bar */}
      <div className="bg-petal text-ink">
        <div className="container-site relative flex h-9 items-center justify-center text-[14px]">
          <span>{promoBar.text}</span>
          <Link href={promoBar.href} className="absolute right-4 font-bold underline underline-offset-2 hover:text-rose sm:right-8">
            {promoBar.linkLabel}
          </Link>
        </div>
      </div>

      {/* Main row: logo left, Shop / About centered, icons right */}
      <div className="border-b border-ink/15">
        <div className="container-site grid h-14 grid-cols-[auto_1fr_auto] items-center md:h-[72px] md:grid-cols-[1fr_auto_1fr]">
          {/* Phone: menu button left. Desktop: logo left. */}
          <div className="flex items-center">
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
            <Link href="/" className="hidden text-rose md:block" aria-label="Mireya home">
              <Logo className="h-14 w-auto" />
            </Link>
          </div>

          {/* Phone: logo centered */}
          <Link href="/" className="justify-self-center text-rose md:hidden" aria-label="Mireya home">
            <Logo className="h-9 w-auto" />
          </Link>

          <nav className="hidden items-center gap-7 font-heading text-[22px] font-semibold leading-none tracking-heading text-[#9e1f55] md:flex">
            <Link href="/shop" className={pathname?.startsWith("/shop") || pathname === "/" ? "border-b border-[#9e1f55] pb-0.5" : "border-b border-transparent pb-0.5 hover:border-[#9e1f55]"}>
              shop
            </Link>
            <Link href="/about" className={pathname === "/about" ? "border-b border-[#9e1f55] pb-0.5" : "border-b border-transparent pb-0.5 hover:border-[#9e1f55]"}>
              about
            </Link>
          </nav>

          <div className="flex items-center justify-end gap-3 md:gap-4">
            <Link href="/shop" aria-label="Search" className="-mr-1 p-1 hover:text-rose md:mr-0">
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
      <nav className="hidden md:block">
        <div className="container-site flex h-12 items-center justify-center gap-10 font-heading text-[20px] font-semibold leading-none tracking-heading text-[#9e1f55]">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-rose">
              {n.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <nav className="flex flex-col gap-4 border-b border-ink/10 bg-porcelain px-5 py-5 font-heading text-[24px] font-semibold tracking-heading text-[#9e1f55] md:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>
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
