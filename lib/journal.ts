/**
 * The Mireya Journal (blog). Add an article by adding an object to `posts` below — newest first.
 * Cover images go in public/journal/ (landscape 3:2, 1600×1067). Body paragraphs are plain text;
 * a paragraph starting with "## " becomes a sub-heading, and one starting with "img:" shows a photo, e.g. "img:/journal/lace-2.jpg".
 * `products` = product slugs to show in the "Shop the story" row.
 */
export type Post = {
  slug: string;
  title: string;
  date: string; // "2026-10-14"
  category: "Fit" | "Style" | "Care" | "Behind the scenes" | "Gifts";
  excerpt: string;
  image: string | null;
  body: string[];
  products?: string[];
};

export const journal = {
  title: "The Mireya Journal",
  intro:
    "Fit guides, styling notes and the stories behind each collection. Practical help with finding bras and lingerie that actually fit, from a brand that makes them in A to G cups and XS to 3X.",
};

export const posts: Post[] = [
  {
    slug: "how-to-measure-your-bra-size-at-home",
    title: "How to Measure Your Bra Size at Home: A 5-Minute Guide",
    date: "2026-10-14",
    category: "Fit",
    excerpt: "A soft tape, a mirror and five minutes. Here’s how to find your band and cup size without a fitting room.",
    image: null,
    body: [
      "Most women are wearing a band that’s too loose and a cup that’s too small. The good news: fixing it takes a tape measure and five minutes.",
      "## Step 1: the band",
      "Wrap the tape snugly around your ribcage, directly under your bust, and breathe out. Round to the nearest even number. That’s your band size.",
      "## Step 2: the bust",
      "Now measure around the fullest part of your bust, keeping the tape level and not tight. Subtract your band measurement from this number.",
      "## Step 3: the cup",
      "Each inch of difference is one cup size: 1 inch = A, 2 = B, 3 = C, 4 = D, 5 = DD, 6 = DDD. So a 32 band with a 36 bust is a 32D.",
      "## Check the fit",
      "The band should sit level all the way round and feel firm on the loosest hook. The centre piece should sit flat against your sternum. If it floats, go up a cup; if the straps dig, go down a band.",
      "Still unsure? Our size guide has a full chart and the sister-size trick, and every bra ships with free exchanges.",
    ],
    products: ["satin-bow-bra-scarlet", "strappy-lace-bra-scarlet"],
  },
  {
    slug: "caring-for-lace-and-satin",
    title: "How to Wash Lace and Satin So They Last",
    date: "2026-10-09",
    category: "Care",
    excerpt: "Delicates don’t need much, but they do need the right things. The three rules that keep lace soft and satin shiny.",
    image: null,
    body: [
      "Lingerie is the most delicate thing in your wardrobe and usually the worst treated. A few habits make a years-long difference.",
      "## Cold, gentle, inside a bag",
      "Hook every bra closed, turn it inside out and put it in a mesh laundry bag. Wash cold on the delicate cycle with a small amount of mild detergent. Skip the fabric softener: it coats lace and dulls satin.",
      "## Never the dryer",
      "Heat is what kills elastic. Lay bras flat or hang them by the centre, never by a strap, and let satin dry away from direct sun.",
      "## Rotate",
      "Elastic needs a day to recover. Two or three bras in rotation will each last far longer than one worn daily.",
    ],
    products: ["lace-strappy-thong-scarlet", "mesh-babydoll-scarlet"],
  },
  {
    slug: "the-scarlet-collection",
    title: "Behind the Scarlet Collection",
    date: "2026-10-06",
    category: "Behind the scenes",
    excerpt: "Our first colour story: why we started with red, how the satin bow came together, and what’s next.",
    image: null,
    body: [
      "Every brand has a first colour. Ours was always going to be red.",
      "Scarlet is the colour people reach for when they want to feel something: a date, a birthday, a Tuesday that deserves better. We wanted lace that looks expensive, satin that catches light, and straps that stay put.",
      "## The satin bow",
      "The bow bra went through eleven samples. The bow kept slipping sideways until we anchored it to the centre gore with a hidden bar tack. Now it sits exactly where it should, all night.",
      "## What’s next",
      "Scarlet is the start. The same four styles arrive in black and ivory before the holidays, with a plum sleep set to follow.",
    ],
    products: ["satin-bow-bra-scarlet", "lace-strappy-thong-scarlet", "mesh-babydoll-scarlet", "strappy-lace-bra-scarlet"],
  },
  {
    slug: "what-to-wear-under-a-backless-dress",
    title: "What to Wear Under a Backless Dress",
    date: "2026-09-28",
    category: "Style",
    excerpt: "Low backs, thin straps, sheer fabrics: the pieces that disappear under tricky outfits.",
    image: null,
    body: [
      "A dress that shows your back doesn’t have to mean no support. It means choosing the right kind.",
      "## Low-back converters",
      "A converter strap hooks onto any bra and pulls the band down to your waist. It’s the cheapest fix and works with the bra you already love.",
      "## Strappy bras as the outfit",
      "If the dress is open at the back, let a strappy bra show on purpose. Match the colour to the dress or go full contrast.",
      "## Bralettes for sheer fabrics",
      "Under something sheer, an unlined lace bralette in a close shade reads as part of the look rather than underwear.",
    ],
    products: ["strappy-lace-bra-scarlet"],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug) ?? null;
}

export function formatDate(d: string) {
  return new Date(d + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
