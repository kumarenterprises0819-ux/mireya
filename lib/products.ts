import { supabasePublic } from "./supabase";
import type { Product, ProductWithVariants, Variant } from "./types";

export const revalidate = 60;

export async function getProducts(opts?: { category?: string; featured?: boolean; limit?: number }) {
  let q = supabasePublic()
    .from("products")
    .select("*")
    .eq("active", true)
    .order("created_at", { ascending: false });
  if (opts?.category) q = q.eq("category", opts.category);
  if (opts?.featured) q = q.eq("featured", true);
  if (opts?.limit) q = q.limit(opts.limit);
  const { data, error } = await q;
  if (error) {
    console.error("getProducts", error.message);
    return [] as Product[];
  }
  return (data ?? []) as Product[];
}

export async function getProductBySlug(slug: string): Promise<ProductWithVariants | null> {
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
