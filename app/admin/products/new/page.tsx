import Link from "next/link";
import { CATEGORY_LABELS } from "@/lib/format";
import { createProduct } from "../../actions";
import { field, label, hint, btnPrimary, btnSecondary, card } from "@/lib/admin-ui";

export const metadata = { title: "Add a product" };

const STEPS = [
  ["identity", "Product identity"],
  ["description", "Description"],
  ["photos", "Photos"],
  ["offer", "Offer & inventory"],
];

export default function NewProductPage() {
  return (
    <div>
      <p className="text-[12px] font-semibold text-ink/50">
        <Link href="/admin/products" className="hover:text-rose">
          Manage inventory
        </Link>{" "}
        › Add a product
      </p>
      <h1 className="mt-1 font-heading text-[34px] font-semibold leading-none tracking-heading text-rose">Add a product</h1>
      <p className="mt-2 text-[14px] font-medium text-ink/60">Fill in the sections below. The listing goes live on the store as soon as you save (untick “Show on store” to keep it as a draft).</p>

      <form action={createProduct} className="mt-6 grid gap-6 lg:grid-cols-[200px_1fr]">
        {/* Step list */}
        <aside className="hidden lg:block">
          <ol className="sticky top-20 space-y-1 text-[13px] font-semibold">
            {STEPS.map(([id, t], i) => (
              <li key={id}>
                <a href={`#${id}`} className="flex items-center gap-3 rounded-md px-3 py-2 text-ink/65 hover:bg-white hover:text-rose">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-petal text-[11px] text-rose">{i + 1}</span>
                  {t}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <div className="min-w-0 space-y-6">
          <Section id="identity" n={1} title="Product identity" sub="What it's called and where it lives in the shop.">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={label}>Product name *</label>
                <input name="name" required className={field} placeholder="Scalloped lace bralette" />
                <p className={hint}>Shown on the card and the product page. Keep the colour out of the name — it goes in the next field.</p>
              </div>
              <div>
                <label className={label}>Colour</label>
                <input name="color" className={field} placeholder="Ivory" />
                <p className={hint}>Products with the same name and different colours are grouped as swatches.</p>
              </div>
              <div>
                <label className={label}>Category *</label>
                <select name="category" className={field}>
                  {Object.entries(CATEGORY_LABELS).map(([c, l]) => (
                    <option key={c} value={c}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </Section>

          <Section id="description" n={2} title="Description" sub="The story on the product page, plus the bullet points under Details.">
            <div className="space-y-4">
              <div>
                <label className={label}>Description</label>
                <textarea name="description" rows={4} className={field} placeholder="Light stretch lace with a scalloped edge and a longline band. Unlined, with removable soft pads." />
              </div>
              <div>
                <label className={label}>Details (one per line)</label>
                <textarea name="details" rows={4} className={field} placeholder={"88% nylon, 12% spandex\nAdjustable straps\nMachine wash cold, lay flat to dry"} />
                <p className={hint}>Fabric, fit and care — each line becomes a bullet.</p>
              </div>
            </div>
          </Section>

          <Section id="photos" n={3} title="Photos" sub="Portrait 4:5 photos look best. Shoot on the #EDE7DA backdrop so empty slots blend in.">
            <input
              name="photos"
              type="file"
              accept="image/*"
              multiple
              className="block w-full rounded-xl border border-dashed border-ink/25 bg-porcelain p-5 text-[13px] font-medium file:mr-4 file:rounded-md file:border-0 file:bg-ink file:px-4 file:py-2.5 file:text-[12px] file:font-semibold file:uppercase file:tracking-wide file:text-white hover:file:bg-wine"
            />
            <p className={hint}>Select several at once (JPG or WebP, under 8 MB each). The first becomes the main photo — you can reorder after saving.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-[12px] font-semibold text-ink/55 hover:text-rose">Or paste image URLs instead</summary>
              <textarea name="images" rows={2} className={`${field} mt-2`} placeholder="One URL per line" />
            </details>
          </Section>

          <Section id="offer" n={4} title="Offer & inventory" sub="Pricing, sizes and how many of each you have.">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={label}>Price (USD) *</label>
                <input name="price" type="number" step="0.01" min="0" required className={field} placeholder="36.00" />
              </div>
              <div>
                <label className={label}>Compare-at price (USD)</label>
                <input name="compare_at" type="number" step="0.01" min="0" className={field} placeholder="72.00" />
                <p className={hint}>Optional. Shown struck through next to the price.</p>
              </div>
              <div>
                <label className={label}>Sizes *</label>
                <input name="sizes" className={field} defaultValue="XS,S,M,L,XL,2X,3X" />
                <p className={hint}>Comma-separated. For bras use band+cup, e.g. 32B,32C,34B,34C — shown as separate Band and Cup pickers.</p>
              </div>
              <div>
                <label className={label}>Stock per size</label>
                <input name="stock" type="number" min="0" className={field} defaultValue={10} />
                <p className={hint}>Starting quantity for every size; adjust each one after saving.</p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-6 border-t border-ink/10 pt-5">
              <label className="flex items-center gap-2 text-[14px] font-semibold">
                <input type="checkbox" name="active" value="on" defaultChecked className="h-4 w-4 accent-rose" /> Show on store
              </label>
              <label className="flex items-center gap-2 text-[14px] font-semibold">
                <input type="checkbox" name="featured" className="h-4 w-4 accent-rose" /> Feature on home page
              </label>
            </div>
          </Section>

          <div className="flex items-center justify-end gap-3">
            <Link href="/admin/products" className={btnSecondary}>
              Cancel
            </Link>
            <button className={btnPrimary}>Save listing</button>
          </div>
        </div>
      </form>
    </div>
  );
}

function Section({ id, n, title, sub, children }: { id: string; n: number; title: string; sub: string; children: React.ReactNode }) {
  return (
    <section id={id} className={`${card} scroll-mt-20`}>
      <div className="mb-5 flex items-start gap-3">
        <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-petal text-[12px] font-bold text-rose">{n}</span>
        <div>
          <h2 className="font-heading text-[24px] font-semibold leading-none tracking-heading text-rose">{title}</h2>
          <p className="mt-1.5 text-[13px] font-medium text-ink/55">{sub}</p>
        </div>
      </div>
      {children}
    </section>
  );
}
