"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";
import { promoBar } from "@/lib/home";
import { NAV } from "@/lib/menu";
import { aboutNav } from "@/lib/about";
import Logo from "./Logo";
import Mark from "./Mark";
import SearchOverlay from "./SearchOverlay";
import MobileMenu from "./MobileMenu";
import AccountButton from "./AccountButton";
import { useWishlist } from "@/lib/wishlist";


export default function Header() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [search, setSearch] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const [menuTop, setMenuTop] = useState(0);
  const savedCount = useWishlist((s) => s.ids.length);
  const count = useCart((s) => s.items.reduce((n, i) => n + i.qty, 0));
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    setOpen(false);
    setHover(null);
    setSearch(false);
  }, [pathname]);

  if (pathname?.startsWith("/admin") || pathname === "/checkout") return null;
  const onAbout = pathname === "/about";

  return (
    <header className="relative sticky top-0 z-40" onMouseLeave={() => setHover(null)}>
      {/* Glass bars. (The blur lives here, not on <header>, so the dropdown below can blur the page itself.) */}
      <div ref={barRef} className="border-b border-ink/15 bg-porcelain/80 backdrop-blur-xl backdrop-saturate-150">
      {/* Promo bar */}
      {promoBar.show && (
      <div className="bg-petal text-ink">
        <div className="container-site relative flex h-9 items-center justify-center text-[14px]">
          <span>{promoBar.text}</span>
          <Link href={promoBar.href} className="absolute right-4 font-bold underline underline-offset-2 hover:text-rose sm:right-8">
            {promoBar.linkLabel}
          </Link>
        </div>
      </div>
      )}

      {/* Main row: logo left, Shop / About centered, icons right */}
      <div className="border-b border-ink/15">
        <div className="container-site grid h-14 grid-cols-[1fr_auto_1fr] items-center md:h-[72px]">
          {/* Phone: menu button left. Desktop: logo left. */}
          <div className="flex items-center">
            <button
              className="-ml-2 p-2 md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => {
                setMenuTop(barRef.current?.getBoundingClientRect().bottom ?? 0);
                setOpen((v) => !v);
              }}
            >
              <span className={`block h-[1.5px] w-5 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
              <span className={`my-[5px] block h-[1.5px] w-5 bg-ink transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
              <span className={`block h-[1.5px] w-5 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
            </button>
            <Link href="/" className="ml-1.5 md:hidden" aria-label="Mireya home">
              <Mark className="h-7 w-7" />
            </Link>
            <Link href="/" className="hidden text-rose md:block" aria-label="Mireya home">
              <Logo className="h-14 w-auto" />
            </Link>
          </div>

          {/* Phone: logo centered */}
          <Link href="/" className="justify-self-center text-rose md:hidden" aria-label="Mireya home">
            <Logo className="h-8 w-auto" />
          </Link>

          <nav className="hidden items-center gap-7 font-heading text-[22px] font-semibold leading-none tracking-heading text-[#9e1f55] md:flex">
            <Link href="/" className={pathname === "/" || pathname?.startsWith("/shop") || pathname?.startsWith("/product") ? "border-b border-[#9e1f55] pb-0.5" : "border-b border-transparent pb-0.5 hover:border-[#9e1f55]"}>
              shop
            </Link>
            <Link href="/about" className={pathname === "/about" ? "border-b border-[#9e1f55] pb-0.5" : "border-b border-transparent pb-0.5 hover:border-[#9e1f55]"}>
              about
            </Link>
          </nav>

          <div className="flex items-center justify-end gap-2 md:gap-4">
            <button type="button" onClick={() => setSearch(true)} aria-label="Search" className="-mr-1 p-1 hover:text-rose md:mr-0">
              <SearchIcon />
            </button>
            <AccountButton />
            <Link href="/wishlist" aria-label="Favorites" className="relative p-1 hover:text-rose">
              <HeartIcon />
              {mounted && savedCount > 0 && (
                <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-rose px-1 text-[10px] text-white">
                  {savedCount}
                </span>
              )}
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

      {/* About sub-row (desktop): replaces the category row while on /about */}
      {onAbout && (
        <nav className="hidden md:block">
          <div className="container-site flex h-12 items-center justify-center gap-10 font-heading text-[20px] font-semibold leading-none tracking-heading text-[#9e1f55]">
            {aboutNav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`border-b pb-0.5 transition-colors ${pathname === n.href ? "border-[#9e1f55]" : "border-transparent hover:border-[#9e1f55]"}`}
              >
                {n.label}
              </Link>
            ))}
          </div>
        </nav>
      )}

      {/* Category row (desktop) with hover menus */}
      <nav className={onAbout ? "hidden" : "hidden md:block"}>
        <div className="container-site flex h-12 items-center justify-center gap-10 font-heading text-[20px] font-semibold leading-none tracking-heading text-[#9e1f55]">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onMouseEnter={() => setHover(n.columns ? n.label : null)}
              onFocus={() => setHover(n.columns ? n.label : null)}
              className={`border-b pb-0.5 transition-colors ${hover === n.label ? "border-[#9e1f55] text-rose" : "border-transparent hover:text-rose"}`}
            >
              {n.label}
            </Link>
          ))}
        </div>

      </nav>

      </div>

{/* Dropdown panel */}
      {NAV.filter((n) => n.columns).map((n) => {
        const isOpen = hover === n.label;
        return (
          <div
            key={n.label}
            aria-hidden={!isOpen}
            className={`absolute left-0 right-0 top-full hidden border-b border-ink/10 bg-porcelain/85 md:block shadow-[0_24px_48px_-24px_rgba(28,16,23,0.25)] backdrop-blur-2xl backdrop-saturate-150 transition-[opacity,transform,filter] will-change-[opacity,transform] ${
              isOpen
                ? "pointer-events-auto translate-y-0 opacity-100 blur-0 duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                : "pointer-events-none -translate-y-1.5 opacity-0 blur-[6px] duration-[320ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
            }`}
          >
            <div className="container-site flex justify-center gap-20 py-9">
              {n.columns!.map((col) => (
                <div key={col.title} className="min-w-[170px]">
                  <p className="font-detail text-[15px] font-semibold text-ink">{col.title}</p>
                  <ul className="mt-3 space-y-2.5">
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <Link href={l.href} className={`font-detail text-[15px] text-ink/85 hover:text-rose ${l.bold ? "font-semibold" : "font-medium"}`}>
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      <SearchOverlay open={search} onClose={() => setSearch(false)} />
      <MobileMenu open={open} onClose={() => setOpen(false)} top={menuTop} />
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

function HeartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" strokeLinejoin="round" />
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
