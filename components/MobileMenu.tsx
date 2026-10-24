"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/menu";

/**
 * Phone menu: frosted-glass sheet that drops under the header.
 * Links stagger in with the same blur/ease motion as the page transitions.
 */
export default function MobileMenu({ open, onClose, top }: { open: boolean; onClose: () => void; top: number }) {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setMounted(true);
      setExpanded(null);
      document.body.style.overflow = "hidden";
      const t = window.setTimeout(() => setShown(true), 20);
      return () => window.clearTimeout(t);
    }
    setShown(false);
    document.body.style.overflow = "";
    const t = window.setTimeout(() => setMounted(false), 450);
    return () => window.clearTimeout(t);
  }, [open]);

  if (!mounted) return null;

  const ease = shown ? "opacity-100 translate-y-0 blur-0" : "opacity-0 -translate-y-2 blur-[6px]";

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden" style={{ top }} role="dialog" aria-modal="true" aria-label="Menu">
      {/* Frosted sheet */}
      <div
        onClick={(e) => e.target === e.currentTarget && onClose()}
        className={`absolute inset-0 overflow-y-auto bg-porcelain/80 backdrop-blur-2xl backdrop-saturate-150 transition-[opacity,transform,filter] ${
          shown ? "opacity-100 duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]" : "opacity-0 duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
        }`}
      >
        <nav className="px-6 pb-10 pt-4">
          <ul className="divide-y divide-ink/10">
            {NAV.map((n, i) => {
              const isOpen = expanded === n.label;
              return (
                <li
                  key={n.href}
                  className={`transition-[opacity,transform,filter] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${ease}`}
                  style={{ transitionDelay: shown ? `${60 + i * 45}ms` : "0ms" }}
                >
                  <div className="flex items-center justify-between">
                    <Link href={n.href} onClick={onClose} className="block py-3.5 font-heading text-[22px] font-semibold leading-none tracking-heading text-[#9e1f55]">
                      {n.label}
                    </Link>
                    {n.columns && (
                      <button
                        type="button"
                        aria-label={isOpen ? "Collapse" : "Expand"}
                        aria-expanded={isOpen}
                        onClick={() => setExpanded(isOpen ? null : n.label)}
                        className="grid h-9 w-9 place-items-center rounded-full text-rose active:bg-petal"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? "rotate-45" : ""}`} aria-hidden>
                          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                        </svg>
                      </button>
                    )}
                  </div>
                  {n.columns && (
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-[500ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                    >
                      <div className="overflow-hidden">
                        <div className="grid grid-cols-2 gap-x-4 gap-y-5 pb-5 pt-1">
                          {n.columns.map((col) => (
                            <div key={col.title}>
                              <p className="font-detail text-[12px] font-semibold uppercase tracking-wide text-ink/55">{col.title}</p>
                              <ul className="mt-1.5 space-y-1.5">
                                {col.links.map((l) => (
                                  <li key={l.label}>
                                    <Link href={l.href} onClick={onClose} className={`font-detail text-[14px] text-ink/85 ${l.bold ? "font-semibold" : "font-medium"}`}>
                                      {l.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Quick links */}
          <div
            className={`mt-6 grid grid-cols-2 gap-2 transition-[opacity,transform,filter] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${ease}`}
            style={{ transitionDelay: shown ? `${60 + NAV.length * 45}ms` : "0ms" }}
          >
            {[
              ["/account", "My account"],
              ["/about", "About Mireya"],
              ["/size-guide", "Find your fit"],
              ["/wishlist", "Favorites"],
              ["/journal", "The Journal"],
              ["/policies/shipping-returns", "Shipping & returns"],
              ["/faq", "FAQs"],
            ].map(([href, label]) => (
              <Link key={href} href={href} onClick={onClose} className="rounded-md bg-white/70 px-3.5 py-3 font-detail text-[14px] font-semibold text-ink active:bg-petal">
                {label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
