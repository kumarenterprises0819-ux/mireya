"use server";

import { revalidatePath } from "next/cache";
import { supabaseAdmin } from "@/lib/supabase";
import { sendShippedEmail } from "@/lib/email";

/* ---------------- Orders ---------------- */

export async function markFulfilled(formData: FormData) {
  const id = String(formData.get("id"));
  const tracking = String(formData.get("tracking") || "").trim();
  const url = String(formData.get("tracking_url") || "").trim();
  const sb = supabaseAdmin();

  const { data: order, error } = await sb
    .from("orders")
    .update({ status: "fulfilled", tracking_number: tracking || null, tracking_url: url || null })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;

  if (tracking) {
    try {
      await sendShippedEmail({ order, tracking: { number: tracking, url: url || null } });
    } catch (e) {
      console.error("shipped email failed", e);
    }
  }
  revalidatePath("/admin/orders");
}

export async function setOrderStatus(formData: FormData) {
  const id = String(formData.get("id"));
  const status = String(formData.get("status"));
  await supabaseAdmin().from("orders").update({ status }).eq("id", id);
  revalidatePath("/admin/orders");
}

/* ---------------- Products ---------------- */

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export async function createProduct(formData: FormData) {
  const sb = supabaseAdmin();
  const name = String(formData.get("name")).trim();
  const color = String(formData.get("color") || "").trim();
  const slug = slugify(`${name}-${color}`) || slugify(name);
  const sizes = String(formData.get("sizes") || "XS,S,M,L,XL,2X,3X")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const stock = Number(formData.get("stock") || 0);
  const images = String(formData.get("images") || "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  const details = String(formData.get("details") || "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  const { data: product, error } = await sb
    .from("products")
    .insert({
      slug,
      name,
      category: String(formData.get("category")),
      description: String(formData.get("description") || "").trim() || null,
      details,
      price_cents: Math.round(Number(formData.get("price")) * 100),
      compare_at_cents: formData.get("compare_at") ? Math.round(Number(formData.get("compare_at")) * 100) : null,
      color: color || null,
      images,
      featured: formData.get("featured") === "on",
      active: formData.get("active") !== "off",
    })
    .select()
    .single();
  if (error) throw new Error(error.message);

  await sb.from("variants").insert(sizes.map((size, i) => ({ product_id: product.id, size, stock, sort: i })));
  revalidatePath("/admin/products");
  revalidatePath("/");
  revalidatePath("/shop");
}

export async function updateStock(formData: FormData) {
  const variantId = String(formData.get("variant_id"));
  const stock = Math.max(0, Number(formData.get("stock") || 0));
  await supabaseAdmin().from("variants").update({ stock }).eq("id", variantId);
  revalidatePath("/admin/products");
}

export async function toggleProduct(formData: FormData) {
  const id = String(formData.get("id"));
  const field = String(formData.get("field")) as "active" | "featured";
  const value = formData.get("value") === "true";
  await supabaseAdmin().from("products").update({ [field]: value }).eq("id", id);
  revalidatePath("/admin/products");
  revalidatePath("/");
  revalidatePath("/shop");
}

export async function updateImages(formData: FormData) {
  const id = String(formData.get("id"));
  const images = String(formData.get("images") || "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  await supabaseAdmin().from("products").update({ images }).eq("id", id);
  revalidatePath("/admin/products");
  revalidatePath("/");
  revalidatePath("/shop");
}

export async function deleteProduct(formData: FormData) {
  const id = String(formData.get("id"));
  await supabaseAdmin().from("products").delete().eq("id", id);
  revalidatePath("/admin/products");
  revalidatePath("/");
  revalidatePath("/shop");
}
