import type { MetadataRoute } from "next";
import { posts } from "@/lib/journal";
import { getProducts } from "@/lib/products";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const products = await getProducts();
  return [
    { url: site, changeFrequency: "weekly", priority: 1 },
    { url: `${site}/shop`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site}/size-guide`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${site}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${site}/journal`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${site}/reviews`, changeFrequency: "weekly", priority: 0.5 },
    { url: `${site}/faq`, changeFrequency: "monthly", priority: 0.5 },
    ...posts.map((p) => ({ url: `${site}/journal/${p.slug}`, lastModified: p.date, priority: 0.6 })),
    ...products.map((p) => ({ url: `${site}/product/${p.slug}`, lastModified: p.created_at, priority: 0.8 })),
  ];
}
