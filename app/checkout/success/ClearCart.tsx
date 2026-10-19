"use client";

import { useEffect } from "react";
import { useCart } from "@/lib/cart";

/** Empties the bag once the customer lands back from Stripe. */
export default function ClearCart() {
  const clear = useCart((s) => s.clear);
  useEffect(() => clear(), [clear]);
  return null;
}
