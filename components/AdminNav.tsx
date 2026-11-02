"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/admin", label: "Dashboard", d: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  { href: "/admin/orders", label: "Orders", d: "M4 7h16v13H4zM8 7V5a4 4 0 0 1 8 0v2" },
  { href: "/admin/products", label: "Products", d: "M12 3 3 7.5 12 12l9-4.5zM3 7.5V16l9 5 9-5V7.5M12 12v9" },
  { href: "/admin/images", label: "Site images", d: "M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4M15 9h.01" },
];

/** Sidebar navigation with the active page highlighted. Becomes a scrolling row on phones. */
export default function AdminNav() {
  const path = usePathname();
  return (
    <nav className="scrollbar-none mt-4 flex gap-1 overflow-x-auto px-3 pb-3 lg:mt-8 lg:block lg:space-y-1 lg:px-3 lg:pb-0">
      {ITEMS.map((it) => {
        const active = it.href === "/admin" ? path === "/admin" : path.startsWith(it.href);
        return (
          <Link
            key={it.href}
            href={it.href}
            className={`flex shrink-0 items-center gap-3 rounded-md px-3 py-2.5 font-detail text-[14px] font-semibold transition-colors ${
              active ? "bg-petal text-rose" : "text-ink/70 hover:bg-porcelain hover:text-rose"
            }`}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={it.d} />
            </svg>
            {it.label}
          </Link>
        );
      })}
    </nav>
  );
}
