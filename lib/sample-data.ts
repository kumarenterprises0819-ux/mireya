import type { ProductWithVariants } from "./types";

/**
 * Demo products used when NEXT_PUBLIC_DEMO=true (no Supabase needed).
 * Lets you preview the design before any accounts are set up. Checkout is disabled in demo mode.
 */
const sizes = ["XS", "S", "M", "L", "XL", "2X", "3X"];

function make(
  id: string,
  slug: string,
  name: string,
  category: ProductWithVariants["category"],
  price: number,
  color: string,
  description: string,
  featured = true,
  compareAt: number | null = null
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
    images: [],
    featured,
    active: true,
    created_at: new Date().toISOString(),
    variants: sizes.map((s, i) => ({
      id: `${id}-${s}`,
      product_id: id,
      size: s,
      sku: null,
      stock: i === 2 ? 2 : i === 5 ? 0 : 12,
      sort: i,
    })),
  };
}

export const sampleProducts: ProductWithVariants[] = [
  make("d1", "soft-cup-bra-rosewood", "Soft cup bra", "bras", 2500, "Rosewood", "Wire-free support with a smooth, seamless cup that disappears under t-shirts. The band is wide and plush so it stays put all day.", true, 4200),
  make("d2", "lace-bralette-ivory", "Scalloped lace bralette", "bralettes", 3600, "Ivory", "Light stretch lace with a scalloped edge and a longline band. Unlined, with removable soft pads."),
  make("d3", "lace-bralette-black", "Scalloped lace bralette", "bralettes", 3600, "Black", "Light stretch lace with a scalloped edge and a longline band. Unlined, with removable soft pads."),
  make("d4", "satin-set-plum", "Satin bralette and short set", "sets", 6800, "Plum", "Two pieces in a washed satin that feels like water. Pair with the matching short or wear the top with jeans.", true, 7800),
  make("d5", "high-waist-brief-rosewood", "High-waist brief", "bottoms", 1800, "Rosewood", "Full coverage, smooth seams, a waistband that doesn't roll.", false),
  make("d6", "lace-thong-black", "Lace thong", "bottoms", 1600, "Black", "The same scalloped lace as the bralette, cut low on the hip.", false),
  make("d7", "sleep-slip-ivory", "Satin sleep slip", "sleepwear", 3200, "Ivory", "A bias-cut slip with a lace neckline and adjustable straps. Sleep in it, or don't.", true, 5400),
  make("d8", "cotton-sleep-set-rose", "Soft cotton sleep set", "sleepwear", 4800, "Dusty rose", "A cami and short in brushed cotton jersey. The set you'll live in on Sundays.", false),
];
