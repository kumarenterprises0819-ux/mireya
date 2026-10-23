export type Category = "bras" | "bralettes" | "sets" | "bottoms" | "sleepwear" | "swim";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  description: string | null;
  details: string[] | null; // bullet points (fabric, fit, care)
  price_cents: number;
  compare_at_cents: number | null;
  color: string | null;
  images: string[]; // public URLs
  featured: boolean;
  active: boolean;
  created_at: string;
};

export type Variant = {
  id: string;
  product_id: string;
  size: string; // XS, S, M, L, XL, 2X, 3X or 32B etc.
  sku: string | null;
  stock: number;
  sort: number;
};

export type ProductWithVariants = Product & { variants: Variant[] };

export type CartItem = {
  variantId: string;
  productId: string;
  slug: string;
  name: string;
  size: string;
  color: string | null;
  priceCents: number;
  compareAtCents?: number | null;
  image: string | null;
  qty: number;
};

export type Order = {
  id: string;
  order_number: number;
  stripe_session_id: string;
  stripe_payment_intent: string | null;
  email: string;
  customer_name: string | null;
  shipping_address: Record<string, unknown> | null;
  subtotal_cents: number;
  shipping_cents: number;
  tax_cents: number;
  total_cents: number;
  status: "paid" | "fulfilled" | "refunded" | "cancelled";
  tracking_number: string | null;
  tracking_url: string | null;
  notes: string | null;
  created_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string | null;
  variant_id: string | null;
  name: string;
  size: string;
  color: string | null;
  qty: number;
  unit_cents: number;
};
