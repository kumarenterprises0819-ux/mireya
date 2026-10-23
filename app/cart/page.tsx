import BagView from "@/components/BagView";
import { getProducts } from "@/lib/products";

export const revalidate = 60;
export const metadata = { title: "Shopping bag", robots: { index: false } };

export default async function CartPage() {
  const all = await getProducts();
  // One card per style, featured first
  const seen = new Set<string>();
  const recommended = all
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .filter((p) => {
      const k = `${p.name}|${p.category}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .slice(0, 4);
  return <BagView recommended={recommended} />;
}
