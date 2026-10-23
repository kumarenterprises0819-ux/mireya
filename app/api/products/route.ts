import { NextResponse } from "next/server";
import { getProducts } from "@/lib/products";

export const revalidate = 60;

/** Lightweight product list for the search overlay and the wishlist page. */
export async function GET() {
  const products = await getProducts();
  return NextResponse.json(
    products.map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      category: p.category,
      color: p.color,
      price_cents: p.price_cents,
      compare_at_cents: p.compare_at_cents,
      images: p.images,
      featured: p.featured,
      created_at: p.created_at,
      description: p.description,
    }))
  );
}
