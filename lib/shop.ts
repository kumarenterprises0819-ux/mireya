/**
 * Shop listing page content. Edit titles, the category tile row, the promo tile and the text block here.
 * Keys: "sale" | "new" | "best" for filters, or a category key (bras, bralettes, sets, bottoms, sleepwear, swim), or "all".
 */

export type ShopPageContent = {
  title: string; // big line; leave empty ("") to start straight at the filters, like the New page
  sub?: string; // second line (e.g. "Up to 40% off")
  tiles?: { label: string; from?: string; href: string; image: string | null }[]; // photo row under the title, 4:5 images 800×1000
  promo?: { eyebrow: string; big: string; small: string; note: string; href: string } | null; // first tile in the grid
  seo?: { heading: string; intro: string[]; sections: { heading: string; body: string }[]; faqs: { q: string; a: string }[] } | null;
  links?: { label: string; href: string }[]; // "Useful links" chips at the bottom
};

const tiles = (prefix: string) => [
  { label: "Shop all", href: `/shop${prefix}`, image: null as string | null },
  { label: "Bras", from: "from $25", href: `/shop?c=bras`, image: null as string | null },
  { label: "Panties", from: "from $12", href: `/shop?c=bottoms`, image: null as string | null },
  { label: "Lingerie", from: "from $40", href: `/shop?c=sets`, image: null as string | null },
  { label: "Swimwear", from: "from $30", href: `/shop?c=swim`, image: null as string | null },
  { label: "Sleep & lounge", from: "from $30", href: `/shop?c=sleepwear`, image: null as string | null },
];

export const shopPages: Record<string, ShopPageContent> = {
  all: { title: "Shop all", tiles: tiles("") },
  sale: {
    title: "Sale",
    sub: "Up to 40% off",
    tiles: tiles("?f=sale"),
    promo: {
      eyebrow: "This won’t last",
      big: "40% off",
      small: "Up to",
      note: "Valid on sale styles only. Priced as marked.",
      href: "/shop?f=sale",
    },
    seo: {
      heading: "Mireya sales & discounts",
      intro: [
        "Looking for Mireya deals worth your time? This is where you can shop bras, panties, lingerie, swimwear and sleep & lounge for less while they’re on sale.",
        "New markdowns drop regularly, so there’s always something worth checking back for.",
      ],
      sections: [
        { heading: "Bras on sale", body: "Discounted bras across every fit, from unlined lace to push-up, in A to G cups." },
        { heading: "Panties on sale", body: "From everyday cotton to lace details, shop panties on sale individually or in bundles." },
        { heading: "Lingerie on sale", body: "Statement pieces at lower prices, including babydolls, bodysuits, corsets and cami sets." },
        { heading: "Sleep & lounge on sale", body: "Comfort-first styles like satin slips and soft sets, now at discounted prices." },
      ],
      faqs: [
        { q: "Are Mireya sales updated regularly?", a: "Yes. New styles and discounts are added often, especially between seasons." },
        { q: "Do sizes sell out quickly?", a: "Popular sizes tend to go first. If your size is gone, join the waitlist on the product page." },
        { q: "Can I return a sale item?", a: "Unworn sale items with tags can be exchanged within 30 days. See shipping & returns for details." },
      ],
    },
    links: [
      { label: "All: up to 40% off", href: "/shop?f=sale" },
      { label: "Bras", href: "/shop?c=bras" },
      { label: "Lingerie", href: "/shop?c=sets" },
      { label: "Panties from $12", href: "/shop?c=bottoms" },
      { label: "Swimwear", href: "/shop?c=swim" },
      { label: "Sleep & lounge", href: "/shop?c=sleepwear" },
    ],
  },
  new: { title: "" }, // reference starts straight at the filters + grid
  best: { title: "Bestsellers", sub: "The styles you keep coming back for", tiles: tiles("?f=best") },
  bras: { title: "Bras", sub: "A to G cups" },
  bralettes: { title: "Bralettes", sub: "Wire-free, lace-first" },
  sets: { title: "Lingerie", sub: "XS to 3X" },
  bottoms: { title: "Panties", sub: "XS to 3X" },
  sleepwear: { title: "Sleep & lounge", sub: "Soft nights, slow mornings" },
  swim: { title: "Swim", sub: "A to G cups" },
};
