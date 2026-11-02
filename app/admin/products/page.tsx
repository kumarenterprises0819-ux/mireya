import Link from "next/link";
import { supabaseAdmin } from "@/lib/supabase";
import { money, CATEGORY_LABELS } from "@/lib/format";
import { btnPrimary, btnSecondary } from "@/lib/admin-ui";
import ProductActions from "@/components/ProductActions";
import type { Product, Variant } from "@/lib/types";

export const dynamic = "force-dynamic";

type Row = Product & { variants: Variant[] };
type Tab = "all" | "active" | "hidden" | "home" | "nophoto" | "low";

const TABS: { key: Tab; label: string }[] = [
  { key: "all", label: "All listings" },
  { key: "active", label: "Active" },
  { key: "hidden", label: "Hidden" },
  { key: "home", label: "On home page" },
  { key: "low", label: "Low / no stock" },
  { key: "nophoto", label: "Missing photos" },
];

const stockOf = (p: Row) => p.variants.reduce((n, v) => n + v.stock, 0);

export default async function ProductsPage({ searchParams }: { searchParams: { q?: string; tab?: string; cat?: string; sort?: string } }) {
  const { data, error } = await supabaseAdmin().from("products").select("*, variants(*)").order("created_at", { ascending: false });
  if (error) return <p className="font-semibold text-rose">Could not load products: {error.message}</p>;
  const all = (data ?? []) as Row[];

  const counts: Record<Tab, number> = {
    all: all.length,
    active: all.filter((p) => p.active).length,
    hidden: all.filter((p) => !p.active).length,
    home: all.filter((p) => p.featured).length,
    low: all.filter((p) => p.variants.some((v) => v.stock <= 3)).length,
    nophoto: all.filter((p) => !p.images?.length).length,
  };

  const tab = (TABS.some((t) => t.key === searchParams.tab) ? searchParams.tab : "all") as Tab;
  const q = (searchParams.q ?? "").trim().toLowerCase();
  const cat = searchParams.cat ?? "";
  const sort = searchParams.sort ?? "new";

  let rows = all.filter((p) => {
    if (tab === "active" && !p.active) return false;
    if (tab === "hidden" && p.active) return false;
    if (tab === "home" && !p.featured) return false;
    if (tab === "low" && !p.variants.some((v) => v.stock <= 3)) return false;
    if (tab === "nophoto" && p.images?.length) return false;
    if (cat && p.category !== cat) return false;
    if (q && !`${p.name} ${p.color ?? ""} ${p.slug} ${CATEGORY_LABELS[p.category]}`.toLowerCase().includes(q)) return false;
    return true;
  });
  rows = rows.sort((a, b) => {
    if (sort === "name") return a.name.localeCompare(b.name);
    if (sort === "price") return b.price_cents - a.price_cents;
    if (sort === "stock") return stockOf(a) - stockOf(b);
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });

  const href = (over: Partial<{ q: string; tab: string; cat: string; sort: string }>) => {
    const u = new URLSearchParams();
    const merged = { q: searchParams.q ?? "", tab, cat, sort, ...over };
    Object.entries(merged).forEach(([k, v]) => v && u.set(k, v));
    const s = u.toString();
    return `/admin/products${s ? `?${s}` : ""}`;
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-[34px] font-semibold leading-none tracking-heading text-rose">Manage inventory</h1>
          <p className="mt-2 text-[14px] font-medium text-ink/60">
            {all.length} listings · {counts.active} live on the store
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/images" className={btnSecondary}>
            Site images
          </Link>
          <Link href="/admin/products/new" className={btnPrimary}>
            + Add a product
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="scrollbar-none mt-6 flex gap-1 overflow-x-auto border-b border-ink/10">
        {TABS.map((t) => (
          <Link
            key={t.key}
            href={href({ tab: t.key === "all" ? "" : t.key })}
            className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-3 py-2.5 text-[14px] font-semibold transition-colors ${
              tab === t.key ? "border-rose text-rose" : "border-transparent text-ink/60 hover:text-rose"
            }`}
          >
            {t.label}
            <span className={`rounded-full px-2 py-0.5 text-[11px] ${tab === t.key ? "bg-petal text-rose" : "bg-ink/[0.06] text-ink/60"}`}>{counts[t.key]}</span>
          </Link>
        ))}
      </div>

      {/* Search + filters */}
      <form className="mt-4 grid gap-3 rounded-2xl bg-white p-4 shadow-sm sm:grid-cols-[1fr_180px_180px_auto]">
        {tab !== "all" && <input type="hidden" name="tab" value={tab} />}
        <label className="block">
          <span className="mb-1 block text-[12px] font-semibold uppercase tracking-wide text-ink/50">Search</span>
          <input name="q" defaultValue={searchParams.q ?? ""} placeholder="Name, colour, category or URL slug" className="w-full rounded-md border border-ink/15 bg-white px-3.5 py-2 text-[14px] font-medium placeholder:text-ink/35 focus:border-rose focus:outline-none" />
        </label>
        <label className="block">
          <span className="mb-1 block text-[12px] font-semibold uppercase tracking-wide text-ink/50">Category</span>
          <select name="cat" defaultValue={cat} className="w-full rounded-md border border-ink/15 bg-white px-3 py-2 text-[14px] font-medium focus:border-rose focus:outline-none">
            <option value="">All</option>
            {Object.entries(CATEGORY_LABELS).map(([c, l]) => (
              <option key={c} value={c}>
                {l}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-[12px] font-semibold uppercase tracking-wide text-ink/50">Sort by</span>
          <select name="sort" defaultValue={sort} className="w-full rounded-md border border-ink/15 bg-white px-3 py-2 text-[14px] font-medium focus:border-rose focus:outline-none">
            <option value="new">Date created: new to old</option>
            <option value="name">Name A–Z</option>
            <option value="price">Price: high to low</option>
            <option value="stock">Stock: low to high</option>
          </select>
        </label>
        <div className="flex items-end gap-2">
          <button className={btnSecondary}>Apply</button>
          {(q || cat || sort !== "new") && (
            <Link href={href({ q: "", cat: "", sort: "" })} className="py-2.5 text-[13px] font-semibold text-ink/55 hover:text-rose">
              Clear
            </Link>
          )}
        </div>
      </form>

      {/* Table */}
      <div className="mt-4 overflow-hidden rounded-2xl bg-white shadow-sm">
        <p className="border-b border-ink/10 px-5 py-2.5 text-[12px] font-semibold text-ink/55">
          {rows.length === all.length ? `${rows.length} listings` : `${rows.length} of ${all.length} listings`}
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] text-left text-[13px]">
            <thead>
              <tr className="bg-porcelain text-[11px] font-semibold uppercase tracking-wide text-ink/55">
                <th className="px-5 py-3">Status</th>
                <th className="px-3 py-3">Product details</th>
                <th className="px-3 py-3">Inventory</th>
                <th className="px-3 py-3">Price</th>
                <th className="px-3 py-3">Created</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
                    <p className="font-heading text-[22px] font-semibold tracking-heading text-rose">Nothing here.</p>
                    <p className="mt-1 text-[13px] font-medium text-ink/60">Try another tab or clear the search.</p>
                  </td>
                </tr>
              )}
              {rows.map((p) => {
                const total = stockOf(p);
                const low = p.variants.filter((v) => v.stock <= 3).length;
                return (
                  <tr key={p.id} className={`align-top font-medium ${p.active ? "" : "bg-porcelain/60"}`}>
                    <td className="px-5 py-4">
                      <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${p.active ? "bg-green-100 text-green-800" : "bg-ink/10 text-ink/60"}`}>
                        {p.active ? "Active" : "Hidden"}
                      </span>
                      {p.featured && <span className="mt-1.5 block w-fit whitespace-nowrap rounded-full bg-petal px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-rose">On home</span>}
                      {!p.images?.length && <span className="mt-1.5 block text-[12px] font-semibold text-rose">Add photos</span>}
                    </td>
                    <td className="px-3 py-4">
                      <div className="flex gap-3">
                        <Link href={`/product/${p.slug}`} target="_blank" className="block h-16 w-[52px] shrink-0 overflow-hidden rounded-md bg-linen">
                          {p.images?.[0] ? <img src={p.images[0]} alt="" className="h-full w-full object-cover" /> : <span className="grid h-full place-items-center text-center text-[9px] font-semibold uppercase leading-tight text-ink/40">No photo</span>}
                        </Link>
                        <div className="min-w-0">
                          <Link href={`/product/${p.slug}`} target="_blank" title="Open on the store" className="font-heading text-[19px] font-semibold leading-tight tracking-heading text-rose hover:underline">
                            {p.name}
                            {p.color ? <span className="font-medium text-ink/55"> — {p.color}</span> : ""}
                          </Link>
                          <p className="mt-1 text-[12px] text-ink/60">{CATEGORY_LABELS[p.category]}</p>
                          <p className="mt-1.5 text-[12px] text-ink/50">
                            <span className="inline-block w-10 uppercase tracking-wide">URL</span>
                            <Link href={`/product/${p.slug}`} target="_blank" className="hover:text-rose">
                              /product/{p.slug}
                            </Link>
                          </p>
                          <p className="text-[12px] text-ink/50">
                            <span className="inline-block w-10 uppercase tracking-wide">Sizes</span>
                            {p.variants
                              .slice()
                              .sort((a, b) => a.sort - b.sort)
                              .map((v) => v.size)
                              .join(", ") || "—"}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-4">
                      <p>
                        <span className="text-[12px] text-ink/55">In stock</span>
                        <span className={`ml-3 text-[15px] font-semibold ${total === 0 ? "text-rose" : ""}`}>{total}</span>
                      </p>
                      <p className="mt-1 text-[12px] text-ink/55">
                        {low > 0 ? <span className="text-rose">{low} size{low === 1 ? "" : "s"} low or out</span> : "All sizes stocked"}
                      </p>
                      <Link href={`/admin/products/${p.id}#stock`} className="mt-2 inline-block text-[12px] font-semibold underline underline-offset-2 hover:text-rose">
                        Edit stock
                      </Link>
                    </td>
                    <td className="px-3 py-4">
                      <p className="text-[15px] font-semibold">{money(p.price_cents)}</p>
                      {p.compare_at_cents ? <p className="text-[12px] text-ink/50 line-through">{money(p.compare_at_cents)}</p> : <p className="text-[12px] text-ink/50">No compare-at</p>}
                      <Link href={`/admin/products/${p.id}#pricing`} className="mt-2 inline-block text-[12px] font-semibold underline underline-offset-2 hover:text-rose">
                        Edit price
                      </Link>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-[12px] text-ink/60">
                      {new Date(p.created_at).toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" })}
                      <br />
                      {new Date(p.created_at).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/admin/products/${p.id}`} className={`${btnSecondary} whitespace-nowrap !py-1.5 !text-[12px]`}>
                          Edit listing
                        </Link>
                        <ProductActions id={p.id} slug={p.slug} active={p.active} featured={p.featured} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
