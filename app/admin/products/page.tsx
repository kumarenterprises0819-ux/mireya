import { supabaseAdmin } from "@/lib/supabase";
import { money, CATEGORY_LABELS } from "@/lib/format";
import { createProduct, updateStock, toggleProduct, updateImages, deleteProduct } from "../actions";
import type { Product, Variant } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const { data, error } = await supabaseAdmin()
    .from("products")
    .select("*, variants(*)")
    .order("created_at", { ascending: false });
  if (error) return <p className="text-rose-deep">Could not load products: {error.message}</p>;
  const products = (data ?? []) as (Product & { variants: Variant[] })[];

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
      {/* New product */}
      <section className="h-fit rounded-2xl bg-petal/60 p-6">
        <h1 className="font-display text-3xl">Add a product</h1>
        <form action={createProduct} className="mt-5 space-y-4 text-[14px]">
          <div>
            <label className="label">Name</label>
            <input name="name" required className="input" placeholder="Scalloped lace bralette" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Color</label>
              <input name="color" className="input" placeholder="Black" />
            </div>
            <div>
              <label className="label">Category</label>
              <select name="category" className="input">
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
              <label className="label">Price (USD)</label>
              <input name="price" type="number" step="0.01" min="0" required className="input" placeholder="36.00" />
            </div>
            <div>
              <label className="label">Compare-at price (optional)</label>
              <input name="compare_at" type="number" step="0.01" min="0" className="input" placeholder="48.00" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Sizes (comma separated)</label>
              <input name="sizes" className="input" defaultValue="XS,S,M,L,XL,2X,3X" />
              <p className="mt-1 text-[12px] text-ink/55">For bras use band+cup, e.g. 32B,32C,34B,34C — the site shows them as separate Band and Cup pickers.</p>
            </div>
            <div>
              <label className="label">Starting stock per size</label>
              <input name="stock" type="number" min="0" className="input" defaultValue={10} />
            </div>
          </div>
          <div>
            <label className="label">Description</label>
            <textarea name="description" rows={3} className="input" />
          </div>
          <div>
            <label className="label">Details (one per line: fabric, fit, care)</label>
            <textarea name="details" rows={3} className="input" />
          </div>
          <div>
            <label className="label">Image URLs (one per line, first is the main photo)</label>
            <textarea name="images" rows={3} className="input" placeholder="https://xxxx.supabase.co/storage/v1/object/public/products/bralette-1.jpg" />
            <p className="mt-1 text-[12px] text-ink/55">
              Upload photos in Supabase → Storage → products, then paste the public URL here.
            </p>
          </div>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="featured" /> Show on home page
          </label>
          <button className="btn-primary">Add product</button>
        </form>
      </section>

      {/* Product list */}
      <section>
        <h2 className="font-display text-3xl">All products ({products.length})</h2>
        <ul className="mt-5 space-y-4">
          {products.map((p) => (
            <li key={p.id} className={`rounded-2xl border p-5 ${p.active ? "border-ink/10" : "border-dashed border-ink/20 opacity-70"}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-medium">
                    {p.name}
                    {p.color ? ` — ${p.color}` : ""}
                  </p>
                  <p className="text-[13px] text-ink/60">
                    {CATEGORY_LABELS[p.category]} · {money(p.price_cents)} · /product/{p.slug}
                  </p>
                </div>
                <div className="flex gap-2 text-[13px]">
                  <form action={toggleProduct}>
                    <input type="hidden" name="id" value={p.id} />
                    <input type="hidden" name="field" value="featured" />
                    <input type="hidden" name="value" value={String(!p.featured)} />
                    <button className="btn-outline px-3 py-1.5 text-[13px]">{p.featured ? "Featured ✓" : "Feature"}</button>
                  </form>
                  <form action={toggleProduct}>
                    <input type="hidden" name="id" value={p.id} />
                    <input type="hidden" name="field" value="active" />
                    <input type="hidden" name="value" value={String(!p.active)} />
                    <button className="btn-outline px-3 py-1.5 text-[13px]">{p.active ? "Hide" : "Show"}</button>
                  </form>
                  <form action={deleteProduct}>
                    <input type="hidden" name="id" value={p.id} />
                    <button className="btn-outline px-3 py-1.5 text-[13px] text-rose-deep">Delete</button>
                  </form>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.variants
                  .sort((a, b) => a.sort - b.sort)
                  .map((v) => (
                    <form key={v.id} action={updateStock} className="flex items-center gap-1 rounded-full border border-ink/15 pl-3 pr-1 text-[13px]">
                      <span className="font-medium">{v.size}</span>
                      <input type="hidden" name="variant_id" value={v.id} />
                      <input name="stock" type="number" min="0" defaultValue={v.stock} className="w-14 rounded-full border-0 bg-transparent px-1 py-1 text-center" />
                      <button className="rounded-full bg-ink px-2 py-1 text-[11px] text-white">Save</button>
                    </form>
                  ))}
              </div>

              <form action={updateImages} className="mt-4 flex gap-2">
                <input type="hidden" name="id" value={p.id} />
                <textarea name="images" rows={2} defaultValue={p.images.join("\n")} className="input py-2 text-[13px]" placeholder="Image URLs, one per line" />
                <button className="btn-outline py-2 text-[13px]">Save images</button>
              </form>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
