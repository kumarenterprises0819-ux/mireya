"use client";

import { useState } from "react";

export default function Waitlist({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    const res = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source: compact ? "footer" : "home" }),
    });
    setState(res.ok ? "done" : "error");
  }

  if (state === "done") {
    return <p className="text-[15px] text-wine">You&apos;re on the list. Watch your inbox.</p>;
  }

  return (
    <form onSubmit={submit} className={compact ? "flex gap-2" : "flex flex-col gap-3 sm:flex-row"}>
      <label className="sr-only" htmlFor={`wl-${compact ? "f" : "h"}`}>
        Email address
      </label>
      <input
        id={`wl-${compact ? "f" : "h"}`}
        type="email"
        required
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="input"
      />
      <button type="submit" disabled={state === "sending"} className={compact ? "btn-primary" : "btn-rose"}>
        {state === "sending" ? "Joining…" : "Join the list"}
      </button>
      {state === "error" && (
        <p className="text-sm text-rose-deep">That didn&apos;t go through. Check the address and try again.</p>
      )}
    </form>
  );
}
