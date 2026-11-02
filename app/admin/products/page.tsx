import { supabaseAdmin } from "@/lib/supabase";
import { money, CATEGORY_LABELS } from "@/lib/format";
import { createProduct, updateStock, toggleProduct, deleteProduct, updateProduct, addProductPhotos, editProductPhoto } from "../actions";
import UploadButton from "@/components/UploadButton";
import type { Product, Variant } from "@/lib/types";

export const dynamic = "force-dynamic";

const field = "w-full rounded-md border border-ink/15 bg-white px-3.5 py-2.5 text-[15px] font-medium placeholder:text-ink/35 focus:border-rose focus:outline-none";
const label = "mb-1.5 block text-[13px] font-semibold uppercase tracking-wide text-ink/60";
const pill = "rounded-md border border-ink/20 bg-white px-3 py-1.5 text-[13px] font-semibold transition-colors hover:border-rose hover:text-rose";

export default async function ProductsPage() {
  const { data, error } = await supabaseAdmin()
    .from("products")
    .select("*, variants(*)")
    .order("created_at", { ascending: false });
  if (error) return <p className="font-semibold text-rose">Could not load products: {error.message}</p>;
  const products = (data ?? []) as (Product & { variants: Variant[] })[];

  return (
    <div className="grid gap-10 lg:grid-cols-[400px_1fr] lg:gap-12">
      {/* New product */}
      <section id="new" className="h-fit scroll-mt-20 rounded-2xl bg-white p-6 shadow-sm lg:sticky lg:top-20">
        <h1 className="font-heading text-[30px] font-semibold tracking-heading text-rose">Add a product</h1>
        <form action={createProduct} className="mt-5 space-y-4">
          <div>
            <label className={label}>Name</label>
            <input name="name" required className={field} placeholder="Satin Bow Bra" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label}>Color</label>
              <input name="color" className={field} placeholder="Scarlet" />
            </div>
            <div>
              <label className={label}>Category</label>
              <select name="category" className={field}>
                {Object.entries(CATEGORY_LABELS).map(([c, l]) => (
                  <option key={c} value={c}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label}>Price (USD)</label>
              <input name="price" type="number" step="0.01" min="0" required className={field} placeholder="30.00" />
            </div>
            <div>
              <label className={label}>Compare-at (optional)</label>
              <input name="compare_at" type="number" step="0.01" min="0" className={field} placeholder="50.00" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label}>Sizes</label>
              <input name="sizes" className={field} defaultValue="XS,S,M,L,XL,2X,3X" />
            </div>
            <div>
              <label className={label}>Stock per size</label>
              <input name="stock" type="number" min="0" className={field} defaultValue={10} />
            </div>
          </div>
          <p className="-mt-2 text-[12px] font-medium text-ink/55">For bras use band+cup, e.g. 32B,32C,34B,34C — shown as separate Band and Cup pickers.</p>
          <div>
            <label className={label}>Description</label>
            <textarea name="description" rows={3} className={field} />
          </div>
          <div>
            <label className={label}>Details (one per line)</label>
            <textarea name="details" rows={3} className={field} placeholder={"88% nylon, 12% spandex\nAdjustable straps\nMachine wash cold"} />
          </div>
          <div>
            <label className={label}>Photos</label>
            <input name="photos" type="file" accept="image/*" multiple className="block w-full text-[13px] font-medium file:mr-3 file:rounded-md file:border-0 file:bg-ink file:px-3 file:py-2 file:text-[12px] file:font-semibold file:uppercase file:tracking-wide file:text-white hover:file:bg-wine" />
            <p className="mt-1 text-[12px] font-medium text-ink/55">Pick one or more JPG/WebP files (under 8 MB each). The first one becomes the main photo; you can reorder after saving.</p>
          </div>
          <details>
            <summary className="cursor-pointer text-[12px] font-semibold text-ink/55 hover:text-rose">Or paste image URLs instead</summary>
            <textarea name="images" rows={2} className={`${field} mt-2`} placeholder="One URL per line" />
          </details>
          <label className="flex items-center gap-2 text-[14px] font-semibold">
            <input type="checkbox" name="featured" className="h-4 w-4 accent-rose" /> Show on home page
          </label>
          <button className="w-full rounded-md bg-ink py-3.5 font-display text-[15px] font-medium uppercase tracking-brand text-white hover:bg-wine">Add product</button>
        </form>
      </section>

      {/* Product list */}
      <section>
        <h2 className="font-heading text-[30px] font-semibold tracking-heading text-rose">
          All products <span className="font-medium text-ink/50">({products.length})</span>
        </h2>
        <ul className="mt-5 space-y-4">
          {products.map((p) => (
            <li key={p.id} className={`rounded-2xl bg-white p-5 shadow-sm ${p.active ? "" : "opacity-60"}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex gap-4">
                  <div className="h-20 w-16 shrink-0 overflow-hidden rounded-md bg-linen">
                    {p.images?.[0] && <img src={p.images[0]} alt="" className="h-full w-full object-cover" />}
                  </div>
                  <div>
                    <p className="font-heading text-[22px] font-semibold leading-tight tracking-heading text-rose">
                      {p.name}
                      {p.color ? <span className="font-medium text-ink/60"> — {p.color}</span> : ""}
                    </p>
                    <p className="mt-1 text-[13px] font-medium text-ink/60">
                      {CATEGORY_LABELS[p.category]} · {money(p.price_cents)}
                      {p.compare_at_cents ? <span className="line-through"> {money(p.compare_at_cents)}</span> : ""} · /product/{p.slug}
                    </p>
                    <div className="mt-1.5 flex gap-1.5">
                      {p.featured && <span className="rounded bg-petal px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-rose">On home</span>}
                      {!p.active && <span className="rounded bg-ink/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-ink/60">Hidden</span>}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <form action={toggleProduct}>
                    <input type="hidden" name="id" value={p.id} />
                    <input type="hidden" name="field" value="featured" />
                    <input type="hidden" name="value" value={String(!p.featured)} />
                    <button className={pill}>{p.featured ? "Remove from home" : "Feature on home"}</button>
                  </form>
                  <form action={toggleProduct}>
                    <input type="hidden" name="id" value={p.id} />
                    <input type="hidden" name="field" value="active" />
                    <input type="hidden" name="value" value={String(!p.active)} />
                    <button className={pill}>{p.active ? "Hide" : "Show"}</button>
                  </form>
                  <form action={deleteProduct}>
                    <input type="hidden" name="id" value={p.id} />
                    <button className={`${pill} text-rose hover:bg-rose hover:text-white`}>Delete</button>
                  </form>
                </div>
              </div>

              <p className="mt-4 text-[12px] font-semibold uppercase tracking-wide text-ink/50">Stock per size</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {p.variants
                  .sort((a, b) => a.sort - b.sort)
                  .map((v) => (
                    <form key={v.id} action={updateStock} className="flex items-center rounded-md border border-ink/15 bg-porcelain pl-3 text-[13px]">
                      <span className="font-semibold">{v.size}</span>
                      <input type="hidden" name="variant_id" value={v.id} />
                      <input name="stock" type="number" min="0" defaultValue={v.stock} className={`w-14 border-0 bg-transparent px-1 py-1.5 text-center font-medium focus:outline-none ${v.stock === 0 ? "text-rose" : ""}`} />
                      <button className="rounded-r-md bg-ink px-2.5 py-1.5 text-[11px] font-semibold uppercase text-white hover:bg-wine">Save</button>
                    </form>
                  ))}
              </div>

              <p className="mt-5 text-[12px] font-semibold uppercase tracking-wide text-ink/50">Photos</p>
              <div className="mt-2 flex flex-wrap items-start gap-2">
                {p.images.map((url, i) => (
                  <div key={url} className="group relative h-24 w-[76px] overflow-hidden rounded-md bg-linen">
                    <img src={url} alt="" className="h-full w-full object-cover" />
                    {i === 0 && <span className="absolute left-1 top-1 rounded bg-ink/80 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-white">Main</span>}
                    <div className="absolute inset-x-0 bottom-0 flex divide-x divide-white/30 bg-ink/80 text-[10px] font-semibold uppercase tracking-wide text-white opacity-0 transition-opacity group-hover:opacity-100">
                      {i > 0 && (
                        <form action={editProductPhoto} className="flex-1">
                          <input type="hidden" name="id" value={p.id} />
                          <input type="hidden" name="url" value={url} />
                          <input type="hidden" name="op" value="main" />
                          <button className="w-full py-1 hover:bg-rose">Main</button>
                        </form>
                      )}
                      <form action={editProductPhoto} className="flex-1">
                        <input type="hidden" name="id" value={p.id} />
                        <input type="hidden" name="url" value={url} />
                        <input type="hidden" name="op" value="remove" />
                        <button className="w-full py-1 hover:bg-rose">Remove</button>
                      </form>
                    </div>
                  </div>
                ))}
                <form action={addProductPhotos} className="flex h-24 w-[76px] items-center justify-center rounded-md border border-dashed border-ink/25 bg-porcelain">
                  <input type="hidden" name="id" value={p.id} />
                  <UploadButton label="+ Add" accept="image/*" name="photos" multiple />
                </form>
              </div>

              <details className="mt-5 rounded-xl bg-porcelain">
                <summary className="cursor-pointer select-none px-4 py-2.5 text-[13px] font-semibold text-rose">Edit details</summary>
                <form action={updateProduct} className="space-y-3 px-4 pb-4 pt-1">
                  <input type="hidden" name="id" value={p.id} />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className={label}>Name</label>
                      <input name="name" required defaultValue={p.name} className={field} />
                    </div>
                    <div>
                      <label className={label}>Color</label>
                      <input name="color" defaultValue={p.color ?? ""} className={field} />
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <label className={label}>Category</label>
                      <select name="category" defaultValue={p.category} className={field}>
                        {Object.entries(CATEGORY_LABELS).map(([c, l]) => (
                          <option key={c} value={c}>
                            {l}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={label}>Price (USD)</label>
                      <input name="price" type="number" step="0.01" min="0" required defaultValue={(p.price_cents / 100).toFixed(2)} className={field} />
                    </div>
                    <div>
                      <label className={label}>Compare-at</label>
                      <input name="compare_at" type="number" step="0.01" min="0" defaultValue={p.compare_at_cents ? (p.compare_at_cents / 100).toFixed(2) : ""} className={field} placeholder="Optional" />
                    </div>
                  </div>
                  <div>
                    <label className={label}>Description</label>
                    <textarea name="description" rows={3} defaultValue={p.description ?? ""} className={field} />
                  </div>
                  <div>
                    <label className={label}>Details (one per line)</label>
                    <textarea name="details" rows={3} defaultValue={(p.details ?? []).join("\n")} className={field} />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <label className="flex items-center gap-2 text-[14px] font-semibold">
                      <input type="checkbox" name="featured" defaultChecked={p.featured} className="h-4 w-4 accent-rose" /> Show on home page
                    </label>
                    <button className="rounded-md bg-ink px-5 py-2.5 text-[13px] font-semibold uppercase tracking-wide text-white hover:bg-wine">Save changes</button>
                  </div>
                </form>
              </details>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
