import Link from "next/link";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <div className="border-b border-ink/10 bg-ink text-porcelain">
        <div className="container-site flex h-14 items-center gap-6 text-[15px]">
          <span className="font-display text-xl italic">Mireya admin</span>
          <Link href="/admin/orders" className="hover:text-rose">Orders</Link>
          <Link href="/admin/products" className="hover:text-rose">Products</Link>
          <Link href="/" className="ml-auto text-porcelain/60 hover:text-porcelain">View store</Link>
        </div>
      </div>
      <div className="container-site py-10">{children}</div>
    </div>
  );
}
