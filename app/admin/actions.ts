"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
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
  const fields = readProductFields(formData);
  if (!fields.name) throw new Error("Name is required.");
  const slug = slugify(`${fields.name}-${fields.color ?? ""}`) || slugify(fields.name);
  const sizes = String(formData.get("sizes") || "XS,S,M,L,XL,2X,3X")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const stock = Number(formData.get("stock") || 0);
  const pasted = String(formData.get("images") || "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  const uploaded = await uploadPhotos(formData, slug);
  const images = [...uploaded, ...pasted];

  const { data: product, error } = await sb
    .from("products")
    .insert({ slug, ...fields, images, active: formData.get("active") === "on" })
    .select()
    .single();
  if (error) throw new Error(error.message);

  await sb.from("variants").insert(sizes.map((size, i) => ({ product_id: product.id, size, stock, sort: i })));
  refreshProducts(slug);
  redirect(`/admin/products/${product.id}?created=1`);
}

/**
 * Make a copy of a listing with the same sizes, stock, prices and copy.
 * With a "color", it becomes a new colour variation of the same style (same name, so the
 * store groups it as a swatch); photos are left empty for you to add. Without one, it's a
 * plain "(copy)". Either way the copy starts hidden.
 */
export async function duplicateProduct(formData: FormData) {
  const id = String(formData.get("id"));
  const color = String(formData.get("color") || "").trim();
  const sb = supabaseAdmin();
  const { data: p } = await sb.from("products").select("*, variants(*)").eq("id", id).single();
  if (!p) return;
  const { id: _id, created_at: _c, variants, ...rest } = p;
  const base = color ? slugify(`${p.name}-${color}`) : `${p.slug}-copy`;
  const { data: taken } = await sb.from("products").select("slug").like("slug", `${base}%`);
  const slug = taken?.some((t: any) => t.slug === base) ? `${base}-${Date.now().toString(36)}` : base;
  const { data: copy, error } = await sb
    .from("products")
    .insert({
      ...rest,
      slug,
      name: color ? p.name : `${p.name} (copy)`,
      color: color || p.color,
      images: color ? [] : p.images,
      active: false,
      featured: false,
    })
    .select()
    .single();
  if (error) throw new Error(error.message);
  if (variants?.length) {
    await sb.from("variants").insert(variants.map((v: any) => ({ product_id: copy.id, size: v.size, stock: v.stock, sort: v.sort, sku: null })));
  }
  refreshProducts();
  redirect(`/admin/products/${copy.id}?variation=1`);
}

/** Update the stock of every size of a product in one go. */
export async function updateAllStock(formData: FormData) {
  const sb = supabaseAdmin();
  const updates: { id: string; stock: number }[] = [];
  formData.forEach((v, k) => {
    if (k.startsWith("stock:")) updates.push({ id: k.slice(6), stock: Math.max(0, Number(v || 0)) });
  });
  await Promise.all(updates.map((u) => sb.from("variants").update({ stock: u.stock }).eq("id", u.id)));
  refreshProducts();
}

const PRODUCT_PAGES = ["/admin/products", "/admin", "/", "/shop"];
const refreshProducts = (slug?: string) => {
  PRODUCT_PAGES.forEach((p) => revalidatePath(p));
  if (slug) revalidatePath(`/product/${slug}`);
};

/** Reads the fields shared by "add" and "edit" forms. */
function readProductFields(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const color = String(formData.get("color") || "").trim();
  const details = String(formData.get("details") || "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  return {
    name,
    color: color || null,
    category: String(formData.get("category")),
    description: String(formData.get("description") || "").trim() || null,
    details,
    price_cents: Math.round(Number(formData.get("price") || 0) * 100),
    compare_at_cents: formData.get("compare_at") ? Math.round(Number(formData.get("compare_at")) * 100) : null,
    featured: formData.get("featured") === "on",
  };
}

/** Uploads every file in the "photos" field to the products bucket and returns their public URLs. */
async function uploadPhotos(formData: FormData, folder: string) {
  const sb = supabaseAdmin();
  const files = formData.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
  const urls: string[] = [];
  for (const file of files) {
    if (file.size > 8 * 1024 * 1024) throw new Error(`${file.name} is over 8 MB. Please compress it first.`);
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
    const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
    const { error } = await sb.storage.from("products").upload(path, file, { contentType: file.type || undefined, upsert: false });
    if (error) throw new Error(`Upload failed: ${error.message}`);
    urls.push(sb.storage.from("products").getPublicUrl(path).data.publicUrl);
  }
  return urls;
}

/** Edit name, color, category, prices, description, details and the home-page flag of an existing product. */
export async function updateProduct(formData: FormData) {
  const id = String(formData.get("id"));
  const fields = readProductFields(formData);
  if (!fields.name) throw new Error("Name is required.");
  const { data, error } = await supabaseAdmin().from("products").update(fields).eq("id", id).select("slug").single();
  if (error) throw new Error(error.message);
  refreshProducts(data?.slug);
}

/** Add one or more photos to a product (appended after the existing ones). */
export async function addProductPhotos(formData: FormData) {
  const id = String(formData.get("id"));
  const sb = supabaseAdmin();
  const { data: product } = await sb.from("products").select("slug, images").eq("id", id).single();
  if (!product) return;
  const urls = await uploadPhotos(formData, product.slug);
  if (urls.length === 0) return;
  const { error } = await sb.from("products").update({ images: [...(product.images ?? []), ...urls] }).eq("id", id);
  if (error) throw new Error(error.message);
  refreshProducts(product.slug);
}

/** Remove one photo, or move it to the front so it becomes the main photo. */
export async function editProductPhoto(formData: FormData) {
  const id = String(formData.get("id"));
  const url = String(formData.get("url"));
  const op = String(formData.get("op")) as "remove" | "main";
  const sb = supabaseAdmin();
  const { data: product } = await sb.from("products").select("slug, images").eq("id", id).single();
  if (!product) return;
  const rest = (product.images ?? []).filter((u: string) => u !== url);
  const images = op === "main" ? [url, ...rest] : rest;
  await sb.from("products").update({ images }).eq("id", id);
  if (op === "remove" && url.includes("/storage/v1/object/public/products/")) {
    const path = url.split("/storage/v1/object/public/products/")[1];
    if (path) await sb.storage.from("products").remove([decodeURIComponent(path)]);
  }
  refreshProducts(product.slug);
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
  refreshProducts();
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
  refreshProducts();
  if (formData.get("then") === "list") redirect("/admin/products");
}
