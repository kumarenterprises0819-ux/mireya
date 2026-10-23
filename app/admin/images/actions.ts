"use server";

import { revalidatePath } from "next/cache";
import { supabaseAdmin } from "@/lib/supabase";
import { setSiteImage } from "@/lib/site-images";

const PAGES = ["/", "/about", "/size-guide", "/reviews", "/wishlist", "/shop", "/admin/images"];

export async function uploadSiteImage(formData: FormData) {
  const key = String(formData.get("key") ?? "");
  const file = formData.get("file") as File | null;
  if (!key || !file || file.size === 0) return;
  if (file.size > 25 * 1024 * 1024) throw new Error("File is over 25 MB. Please compress it first.");

  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const path = `${key.replace(/\./g, "/")}-${Date.now()}.${ext}`;
  const sb = supabaseAdmin();
  const { error } = await sb.storage.from("site").upload(path, file, { contentType: file.type || undefined, upsert: true });
  if (error) throw new Error(error.message);
  const { data } = sb.storage.from("site").getPublicUrl(path);
  await setSiteImage(key, data.publicUrl);
  PAGES.forEach((p) => revalidatePath(p));
}

export async function clearSiteImage(formData: FormData) {
  const key = String(formData.get("key") ?? "");
  if (!key) return;
  await setSiteImage(key, null);
  PAGES.forEach((p) => revalidatePath(p));
}
