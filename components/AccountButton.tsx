"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth";

/** Header account icon: opens sign-in when logged out, goes to /account when logged in. */
export default function AccountButton({ className = "" }: { className?: string }) {
  const { user, init, openModal } = useAuth();
  useEffect(() => init(), [init]);

  const icon = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" strokeLinecap="round" />
    </svg>
  );

  if (user)
    return (
      <Link href="/account" aria-label="My account" className={`relative p-1 hover:text-rose ${className}`}>
        {icon}
        <span className="absolute right-0.5 top-0.5 h-2 w-2 rounded-full bg-rose ring-2 ring-porcelain" />
      </Link>
    );
  return (
    <button type="button" onClick={openModal} aria-label="Sign in" className={`p-1 hover:text-rose ${className}`}>
      {icon}
    </button>
  );
}
