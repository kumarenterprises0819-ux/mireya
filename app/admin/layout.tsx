import Link from "next/link";
import Logo from "@/components/Logo";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-porcelain font-detail text-ink">
      <div className="border-b border-ink/10 bg-white">
        <div className="container-site flex h-16 items-center gap-8">
          <Link href="/admin" className="flex items-center gap-3 text-rose">
            <Logo className="h-9 w-auto" />
            <span className="rounded-md bg-petal px-2 py-0.5 font-detail text-[11px] font-semibold uppercase tracking-wide text-rose">Admin</span>
          </Link>
          <nav className="flex items-center gap-6 font-heading text-[20px] font-semibold tracking-heading text-[#9e1f55]">
            <Link href="/admin/orders" className="border-b border-transparent pb-0.5 hover:border-[#9e1f55]">
              orders
            </Link>
            <Link href="/admin/products" className="border-b border-transparent pb-0.5 hover:border-[#9e1f55]">
              products
            </Link>
            <Link href="/admin/images" className="border-b border-transparent pb-0.5 hover:border-[#9e1f55]">
              site images
            </Link>
          </nav>
          <Link href="/" className="ml-auto font-detail text-[14px] font-semibold text-ink/60 hover:text-rose">
            View store →
          </Link>
        </div>
      </div>
      <div className="container-site py-10">{children}</div>
    </div>
  );
}
