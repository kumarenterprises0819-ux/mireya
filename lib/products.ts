import { supabasePublic } from "./supabase";
import type { Product, ProductWithVariants, Variant } from "./types";
import { sampleProducts } from "./sample-data";

const DEMO = process.env.NEXT_PUBLIC_DEMO === "true";
// True once Supabase keys are set. Until then the store renders empty instead of crashing the build.
const CONFIGURED = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const revalidate = 60;

export type ProductFilter = "sale" | "new" | "best";

export async function getProducts(opts?: { category?: string; featured?: boolean; limit?: number; filter?: ProductFilter }) {
  if (opts?.filter === "best") opts = { ...opts, featured: true, filter: undefined };
  if (DEMO) {
    let list = sampleProducts.filter((p) => (!opts?.category || p.category === opts.category) && (!opts?.featured || p.featured));
    if (opts?.filter === "sale") list = list.filter((p) => p.compare_at_cents && p.compare_at_cents > p.price_cents);
    if (opts?.filter === "new") list = list.slice(0, 4);
    if (opts?.limit) list = list.slice(0, opts.limit);
    return list as Product[];
  }
  if (!CONFIGURED) {
    console.warn("Supabase is not configured; set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (or NEXT_PUBLIC_DEMO=true).");
    return [] as Product[];
  }
  let q = supabasePublic()
    .from("products")
    .select("*")
    .eq("active", true)
    .order("created_at", { ascending: false });
  if (opts?.category) q = q.eq("category", opts.category);
  if (opts?.featured) q = q.eq("featured", true);
  if (opts?.filter === "sale") q = q.not("compare_at_cents", "is", null);
  if (opts?.filter === "new") q = q.gte("created_at", new Date(Date.now() - 45 * 86400000).toISOString());
  if (opts?.limit) q = q.limit(opts.limit);
  const { data, error } = await q;
  if (error) {
    console.error("getProducts", error.message);
    return [] as Product[];
  }
  return (data ?? []) as Product[];
}

export async function getProductBySlug(slug: string): Promise<ProductWithVariants | null> {
  if (DEMO) return sampleProducts.find((p) => p.slug === slug) ?? null;
  if (!CONFIGURED) return null;
  const sb = supabasePublic();
  const { data: product, error } = await sb
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("active", true)
    .maybeSingle();
  if (error || !product) return null;
  const { data: variants } = await sb
    .from("variants")
    .select("*")
    .eq("product_id", product.id)
    .order("sort", { ascending: true });
  return { ...(product as Product), variants: (variants ?? []) as Variant[] };
}

export async function getVariantsForCheckout(variantIds: string[]) {
  const { data, error } = await supabasePublic()
    .from("variants")
    .select("id, size, stock, product_id, products!inner(id, slug, name, color, price_cents, images, active)")
    .in("id", variantIds);
  if (error) throw new Error(error.message);
  return data ?? [];
}
