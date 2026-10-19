"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";

const nav = [
  { href: "/shop", label: "Shop all" },
  { href: "/shop?c=bras", label: "Bras" },
  { href: "/shop?c=bralettes", label: "Bralettes" },
  { href: "/shop?c=sets", label: "Sets" },
  { href: "/shop?c=sleepwear", label: "Sleepwear" },
  { href: "/size-guide", label: "Size guide" },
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
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-porcelain/90 backdrop-blur">
      <div className="bg-wine text-petal text-center text-[13px] py-2 px-4">
        Free US shipping on orders over $75 · Easy 30-day exchanges
      </div>
      <div className="container-site flex h-16 items-center justify-between gap-6">
        <button
          className="md:hidden -ml-2 p-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-[2px] w-5 bg-ink mb-[5px]" />
          <span className="block h-[2px] w-5 bg-ink mb-[5px]" />
          <span className="block h-[2px] w-5 bg-ink" />
        </button>

        <Link href="/" className="font-display text-[28px] italic tracking-tightest leading-none">
          Mireya
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-[15px]">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-rose transition-colors">
              {n.label}
            </Link>
          ))}
        </nav>

        <Link href="/cart" className="relative flex items-center gap-2 text-[15px]">
          <span className="hidden sm:inline">Bag</span>
          <span className="grid h-7 min-w-7 place-items-center rounded-full bg-ink px-2 text-[12px] text-porcelain">
            {mounted ? count : 0}
          </span>
        </Link>
      </div>

      {open && (
        <nav className="md:hidden border-t border-ink/10 bg-porcelain px-5 py-4 flex flex-col gap-4 text-lg">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
