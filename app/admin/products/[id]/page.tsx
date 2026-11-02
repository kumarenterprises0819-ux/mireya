import Link from "next/link";
import { notFound } from "next/navigation";
import { supabaseAdmin } from "@/lib/supabase";
import { money, CATEGORY_LABELS } from "@/lib/format";
import { updateProduct, addProductPhotos, editProductPhoto, updateAllStock, toggleProduct, duplicateProduct, deleteProduct } from "../../actions";
import { field, label, hint, btnPrimary, btnSecondary, card } from "@/lib/admin-ui";
import UploadButton from "@/components/UploadButton";
import type { Product, Variant } from "@/lib/types";

export const dynamic = "force-dynamic";

const NAV = [
  ["details", "Details"],
  ["photos", "Photos"],
  ["pricing", "Pricing"],
  ["stock", "Stock"],
  ["colours", "Colours"],
  ["visibility", "Visibility"],
];

export default async function EditProductPage({ params, searchParams }: { params: { id: string }; searchParams: { created?: string; variation?: string } }) {
  const sb = supabaseAdmin();
  const { data } = await sb.from("products").select("*, variants(*)").eq("id", params.id).single();
  if (!data) notFound();
  const p = data as Product & { variants: Variant[] };
  const { data: sisterData } = await sb.from("products").select("id, color, active, images").eq("name", p.name).eq("category", p.category).neq("id", p.id).order("created_at");
  const sisters = (sisterData ?? []) as { id: string; color: string | null; active: boolean; images: string[] }[];
  const variants = p.variants.slice().sort((a, b) => a.sort - b.sort);
  const total = variants.reduce((n, v) => n + v.stock, 0);

  return (
    <div>
      <p className="text-[12px] font-semibold text-ink/50">
        <Link href="/admin/products" className="hover:text-rose">
          Manage inventory
        </Link>{" "}
        › Edit listing
      </p>
      <div className="mt-1 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-[34px] font-semibold leading-none tracking-heading text-rose">
            {p.name}
            {p.color ? <span className="font-medium text-ink/50"> — {p.color}</span> : ""}
          </h1>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-[13px] font-medium text-ink/60">
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${p.active ? "bg-green-100 text-green-800" : "bg-ink/10 text-ink/60"}`}>{p.active ? "Active" : "Hidden"}</span>
            {p.featured && <span className="rounded-full bg-petal px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-rose">On home</span>}
            <span>{CATEGORY_LABELS[p.category]}</span>·<span>{money(p.price_cents)}</span>·<span>{total} in stock</span>
          </p>
        </div>
        <div className="flex gap-2">
          <Link href={`/product/${p.slug}`} target="_blank" className={btnSecondary}>
            View on store ↗
          </Link>
          <form action={duplicateProduct}>
            <input type="hidden" name="id" value={p.id} />
            <button className={btnSecondary}>Copy listing</button>
          </form>
        </div>
      </div>

      {searchParams.variation && (
        <div className="mt-5 rounded-xl bg-green-50 px-4 py-3 text-[14px] font-semibold text-green-800">
          New colour created as a hidden draft. Add its photos below, then switch it to “Show on store” — it will appear as a swatch next to the other colours.
        </div>
      )}
      {searchParams.created && (
        <div className="mt-5 rounded-xl bg-green-50 px-4 py-3 text-[14px] font-semibold text-green-800">
          Listing saved. Add more photos or fine-tune stock below — changes show on the store within a minute.
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[200px_1fr]">
        <aside className="hidden lg:block">
          <nav className="sticky top-20 space-y-1 text-[13px] font-semibold">
            {NAV.map(([id, t]) => (
              <a key={id} href={`#${id}`} className="block rounded-md px-3 py-2 text-ink/65 hover:bg-white hover:text-rose">
                {t}
              </a>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 space-y-6">
          {/* ---------- Details + pricing (one form) ---------- */}
          <form action={updateProduct} className="space-y-6">
            <input type="hidden" name="id" value={p.id} />
            <Block id="details" title="Details" sub="Name, colour, category and the copy on the product page.">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={label}>Product name *</label>
                  <input name="name" required defaultValue={p.name} className={field} />
                </div>
                <div>
                  <label className={label}>Colour</label>
                  <input name="color" defaultValue={p.color ?? ""} className={field} />
                </div>
                <div>
                  <label className={label}>Category *</label>
                  <select name="category" defaultValue={p.category} className={field}>
                    {Object.entries(CATEGORY_LABELS).map(([c, l]) => (
                      <option key={c} value={c}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className={label}>Description</label>
                  <textarea name="description" rows={4} defaultValue={p.description ?? ""} className={field} />
                </div>
                <div className="sm:col-span-2">
                  <label className={label}>Details (one per line)</label>
                  <textarea name="details" rows={4} defaultValue={(p.details ?? []).join("\n")} className={field} />
                </div>
              </div>
              <p className={`${hint} mt-4`}>
                Store URL: <span className="font-semibold">/product/{p.slug}</span> (fixed once created, so links and bookmarks keep working).
              </p>
            </Block>

            <Block id="pricing" title="Pricing" sub="What customers pay, and the struck-through “was” price.">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={label}>Price (USD) *</label>
                  <input name="price" type="number" step="0.01" min="0" required defaultValue={(p.price_cents / 100).toFixed(2)} className={field} />
                </div>
                <div>
                  <label className={label}>Compare-at price (USD)</label>
                  <input name="compare_at" type="number" step="0.01" min="0" defaultValue={p.compare_at_cents ? (p.compare_at_cents / 100).toFixed(2) : ""} className={field} placeholder="Leave empty to use the sitewide sale" />
                  <p className={hint}>If empty, the sitewide sale % (set in lib/home.ts) decides the “was” price.</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5">
                <label className="flex items-center gap-2 text-[14px] font-semibold">
                  <input type="checkbox" name="featured" defaultChecked={p.featured} className="h-4 w-4 accent-rose" /> Feature on home page
                </label>
                <button className={btnPrimary}>Save details &amp; pricing</button>
              </div>
            </Block>
          </form>

          {/* ---------- Photos ---------- */}
          <Block id="photos" title="Photos" sub="Hover a photo to make it the main one or remove it. Portrait 4:5 works best.">
            <div className="flex flex-wrap gap-3">
              {p.images.map((url, i) => (
                <div key={url} className="group relative h-40 w-32 overflow-hidden rounded-lg bg-linen">
                  <img src={url} alt="" className="h-full w-full object-cover" />
                  {i === 0 && <span className="absolute left-2 top-2 rounded bg-ink/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">Main</span>}
                  <div className="absolute inset-x-0 bottom-0 flex divide-x divide-white/30 bg-ink/85 text-[11px] font-semibold uppercase tracking-wide text-white opacity-0 transition-opacity group-hover:opacity-100">
                    {i > 0 && (
                      <form action={editProductPhoto} className="flex-1">
                        <input type="hidden" name="id" value={p.id} />
                        <input type="hidden" name="url" value={url} />
                        <input type="hidden" name="op" value="main" />
                        <button className="w-full py-2 hover:bg-rose">Make main</button>
                      </form>
                    )}
                    <form action={editProductPhoto} className="flex-1">
                      <input type="hidden" name="id" value={p.id} />
                      <input type="hidden" name="url" value={url} />
                      <input type="hidden" name="op" value="remove" />
                      <button className="w-full py-2 hover:bg-rose">Remove</button>
                    </form>
                  </div>
                </div>
              ))}
              <form action={addProductPhotos} className="flex h-40 w-32 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-ink/25 bg-porcelain text-center">
                <input type="hidden" name="id" value={p.id} />
                <UploadButton label="+ Add photos" accept="image/*" name="photos" multiple />
                <span className="px-2 text-[11px] font-medium text-ink/50">JPG / WebP, under 8 MB</span>
              </form>
            </div>
            {p.images.length === 0 && <p className={`${hint} mt-3 text-rose`}>No photos yet — the card shows the beige placeholder until you add one.</p>}
          </Block>

          {/* ---------- Stock ---------- */}
          <form action={updateAllStock}>
            <Block id="stock" title="Stock" sub="Quantity available for each size. Sizes at 0 show as sold out.">
              <div className="grid gap-3 sm:grid-cols-3 md:grid-cols-4">
                {variants.map((v) => (
                  <label key={v.id} className="block rounded-lg border border-ink/10 bg-porcelain px-3 py-2.5">
                    <span className="block text-[12px] font-semibold uppercase tracking-wide text-ink/55">{v.size}</span>
                    <input name={`stock:${v.id}`} type="number" min="0" defaultValue={v.stock} className={`mt-1 w-full rounded-md border border-ink/15 bg-white px-3 py-1.5 text-[15px] font-semibold focus:border-rose focus:outline-none ${v.stock === 0 ? "text-rose" : v.stock <= 3 ? "text-wine" : ""}`} />
                  </label>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between gap-4 border-t border-ink/10 pt-5">
                <p className="text-[13px] font-medium text-ink/60">
                  Total <span className="font-semibold text-ink">{total}</span> units across {variants.length} sizes
                </p>
                <button className={btnPrimary}>Save stock</button>
              </div>
            </Block>
          </form>

          {/* ---------- Colours ---------- */}
          <Block id="colours" title="Colours" sub="Each colour is its own listing with its own photos and stock. Listings with the same name are grouped as swatches on the store.">
            <div className="flex flex-wrap gap-2">
              <span className="flex items-center gap-2 rounded-full border border-rose bg-petal px-3 py-1.5 text-[13px] font-semibold text-rose">
                {p.color || "No colour"} <span className="text-[11px] font-medium text-rose/70">this one</span>
              </span>
              {sisters.map((s) => (
                <Link key={s.id} href={`/admin/products/${s.id}`} className="flex items-center gap-2 rounded-full border border-ink/15 bg-white px-3 py-1.5 text-[13px] font-semibold hover:border-rose hover:text-rose">
                  {s.color || "No colour"}
                  {!s.active && <span className="text-[11px] font-medium text-ink/45">hidden</span>}
                  {s.images.length === 0 && <span className="text-[11px] font-medium text-rose/70">no photos</span>}
                </Link>
              ))}
            </div>
            <form action={duplicateProduct} className="mt-5 flex flex-wrap items-end gap-3 border-t border-ink/10 pt-5">
              <input type="hidden" name="id" value={p.id} />
              <div className="w-full sm:w-64">
                <label className={label}>Add a colour</label>
                <input name="color" required placeholder="Rosewood" className={field} />
              </div>
              <button className={btnPrimary}>Create colour variation</button>
              <p className={`${hint} w-full`}>Copies this listing’s name, description, prices, sizes and stock into a hidden draft for the new colour. You then add its photos and show it.</p>
            </form>
          </Block>

          {/* ---------- Visibility ---------- */}
          <Block id="visibility" title="Visibility" sub="Hide a listing to keep it as a draft, or delete it for good.">
            <div className="flex flex-wrap gap-3">
              <form action={toggleProduct}>
                <input type="hidden" name="id" value={p.id} />
                <input type="hidden" name="field" value="active" />
                <input type="hidden" name="value" value={String(!p.active)} />
                <button className={btnSecondary}>{p.active ? "Hide from store" : "Show on store"}</button>
              </form>
              <form action={deleteProduct}>
                <input type="hidden" name="id" value={p.id} />
                <input type="hidden" name="then" value="list" />
                <button className={`${btnSecondary} border-rose/40 text-rose hover:bg-rose hover:text-white`}>Delete listing</button>
              </form>
            </div>
          </Block>
        </div>
      </div>
    </div>
  );
}

function Block({ id, title, sub, children }: { id: string; title: string; sub: string; children: React.ReactNode }) {
  return (
    <section id={id} className={`${card} scroll-mt-20`}>
      <h2 className="font-heading text-[24px] font-semibold leading-none tracking-heading text-rose">{title}</h2>
      <p className="mb-5 mt-1.5 text-[13px] font-medium text-ink/55">{sub}</p>
      {children}
    </section>
  );
}
