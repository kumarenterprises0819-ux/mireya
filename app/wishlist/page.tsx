import WishlistGrid from "@/components/WishlistGrid";
import { getSiteImages, img } from "@/lib/site-images";

export const metadata = { title: "My favorites", robots: { index: false } };

export default async function WishlistPage() {
  const S = await getSiteImages();
  return <WishlistGrid heroImage={img(S, "wishlist.hero")} />;
}
