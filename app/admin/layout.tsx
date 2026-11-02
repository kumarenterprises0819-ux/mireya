import Link from "next/link";
import Logo from "@/components/Logo";
import AdminNav from "@/components/AdminNav";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-porcelain font-detail text-ink lg:grid lg:grid-cols-[232px_1fr] lg:items-start">
      {/* ---------- Sidebar ---------- */}
      <aside className="flex flex-col border-b border-ink/10 bg-white lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r lg:shadow-[1px_0_0_rgba(28,16,23,0.06)]">
        <div className="flex items-center justify-between px-5 pt-5 lg:block lg:px-6 lg:pt-7">
          <Link href="/admin" className="block text-rose">
            <Logo className="h-9 w-auto lg:h-11" />
          </Link>
          <p className="font-detail text-[12px] font-medium uppercase tracking-[0.12em] text-ink/50 lg:mt-2">Admin · Lingerie studio</p>
        </div>

        <AdminNav />

        <div className="hidden px-6 pb-7 lg:block">
          <Link
            href="/admin/products/new"
            className="btn-primary flex items-center justify-center gap-2 rounded-md px-4 py-3 font-detail text-[15px] font-normal uppercase tracking-[0.06em]"
          >
            <span className="text-[18px] leading-none">+</span> Add product
          </Link>
          <div className="mt-7 space-y-3 border-t border-ink/10 pt-5 text-[14px] font-medium text-ink/70">
            <Link href="/" className="flex items-center gap-2.5 hover:text-rose">
              <Icon d="M3 12 12 4l9 8M5 10v10h14V10" /> View store
            </Link>
            <Link href="/admin/images" className="flex items-center gap-2.5 hover:text-rose">
              <Icon d="M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4" /> Site images
            </Link>
          </div>
          <div className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-petal font-heading text-[16px] font-bold text-rose">M</div>
            <div>
              <p className="text-[14px] font-semibold">Mireya team</p>
              <p className="text-[11px] font-medium uppercase tracking-wide text-ink/50">Store owner</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ---------- Main ---------- */}
      <div className="min-w-0">
        <div className="hidden h-14 items-center gap-5 border-b border-ink/10 bg-white/70 px-8 backdrop-blur lg:flex">
          <form action="/admin/products" className="relative w-80">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/45" aria-hidden>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input name="q" placeholder="Search listings by name, colour or category" className="w-full rounded-full border border-ink/15 bg-white py-1.5 pl-9 pr-3 text-[13px] font-medium placeholder:text-ink/40 focus:border-rose focus:outline-none" />
          </form>
          <p className="ml-auto text-[13px] font-medium text-ink/55">
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </p>
          <Link href="/" className="rounded-md border border-ink/15 bg-white px-3 py-1.5 text-[13px] font-semibold hover:border-rose hover:text-rose">
            View store →
          </Link>
        </div>
        <div className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</div>
      </div>
    </div>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}
