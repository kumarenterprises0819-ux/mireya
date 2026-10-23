"use client";

import { usePathname } from "next/navigation";

/** Hides the footer on the checkout gate page (keeps it a focused, distraction-free step). */
export default function FooterGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/checkout" || pathname?.startsWith("/admin")) return null;
  return <>{children}</>;
}
