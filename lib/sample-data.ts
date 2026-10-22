import type { ProductWithVariants } from "./types";

/**
 * Demo products used when NEXT_PUBLIC_DEMO=true (no Supabase needed).
 * Lets you preview the design before any accounts are set up. Checkout is disabled in demo mode.
 */
const sizes = ["XS", "S", "M", "L", "XL", "2X", "3X"];
// Bra sizes: band + cup, as separate pickers on the product page
const braSizes = ["30B","30C","30D","32A","32B","32C","32D","32DD","34A","34B","34C","34D","34DD","34DDD","36B","36C","36D","36DD","36DDD","38C","38D","38DD"];

function make(
  id: string,
  slug: string,
  name: string,
  category: ProductWithVariants["category"],
  price: number,
  color: string,
  description: string,
  featured = true,
  compareAt: number | null = null,
  images: string[] = []
): ProductWithVariants {
  return {
    id,
    slug,
    name,
    category,
    description,
    details: ["88% nylon, 12% spandex", "Adjustable straps", "Machine wash cold, lay flat to dry"],
    price_cents: price,
    compare_at_cents: compareAt,
    color,
    images,
    featured,
    active: true,
    created_at: new Date().toISOString(),
    variants: (category === "bras" ? braSizes : sizes).map((s, i) => ({
      id: `${id}-${s}`,
      product_id: id,
      size: s,
      sku: null,
      stock: i === 2 ? 2 : i === 5 || i === 0 ? 0 : 12,
      sort: i,
    })),
  };
}

export const sampleProducts: ProductWithVariants[] = [
  make("p1", "satin-bow-bra-scarlet", "Satin Bow Bra", "bras", 3000, "Scarlet", "A soft satin bralette tied with an oversized bow at the front. Unlined, light support, made for being seen.", true, 5000, ["/products/satin-bow-bra-scarlet-1.webp", "/products/satin-bow-bra-scarlet-2.webp"]),
  make("p2", "lace-strappy-thong-scarlet", "Lace Strappy Thong", "bottoms", 1800, "Scarlet", "Scarlet lace with black strapping across the hip. Low rise, minimal coverage.", true, 2500, ["/products/lace-strappy-thong-scarlet-1.webp", "/products/lace-strappy-thong-scarlet-2.webp"]),
  make("p3", "mesh-babydoll-scarlet", "Mesh Babydoll", "sleepwear", 4200, "Scarlet", "Sheer mesh babydoll with a lace-trimmed cup and ruffled hem. Comes with a matching thong.", true, 6000, ["/products/mesh-babydoll-scarlet-1.webp", "/products/mesh-babydoll-scarlet-2.webp"]),
  make("p4", "strappy-lace-bra-scarlet", "Strappy Lace Bra", "bras", 3400, "Scarlet", "Unlined scarlet lace with a black strappy neckline and a gold ring detail. Adjustable straps, hook-and-eye back.", true, 4800, ["/products/strappy-lace-bra-scarlet-1.webp", "/products/strappy-lace-bra-scarlet-2.webp"]),
  make("d1", "soft-cup-bra-rosewood", "Soft cup bra", "bras", 2500, "Rosewood", "Wire-free support with a smooth, seamless cup that disappears under t-shirts. The band is wide and plush so it stays put all day.", false, 4200),
  make("d2", "lace-bralette-ivory", "Scalloped lace bralette", "bralettes", 3600, "Ivory", "Light stretch lace with a scalloped edge and a longline band. Unlined, with removable soft pads.", false),
  make("d3", "lace-bralette-black", "Scalloped lace bralette", "bralettes", 3600, "Black", "Light stretch lace with a scalloped edge and a longline band. Unlined, with removable soft pads.", false),
  make("d4", "satin-set-plum", "Satin bralette and short set", "sets", 6800, "Plum", "Two pieces in a washed satin that feels like water. Pair with the matching short or wear the top with jeans.", false, 7800),
  make("d5", "high-waist-brief-rosewood", "High-waist brief", "bottoms", 1800, "Rosewood", "Full coverage, smooth seams, a waistband that doesn't roll.", false),
  make("d6", "lace-thong-black", "Lace thong", "bottoms", 1600, "Black", "The same scalloped lace as the bralette, cut low on the hip.", false),
  make("d7", "sleep-slip-ivory", "Satin sleep slip", "sleepwear", 3200, "Ivory", "A bias-cut slip with a lace neckline and adjustable straps. Sleep in it, or don't.", false, 5400),
  make("d8", "cotton-sleep-set-rose", "Soft cotton sleep set", "sleepwear", 4800, "Dusty rose", "A cami and short in brushed cotton jersey. The set you'll live in on Sundays.", false),
];
