/**
 * "About" page content. Edit the words and drop image paths in here (put files in public/about/).
 */

/** Links shown in the row under the header while you're on the About page (replaces the category row). */
export const aboutNav = [
  { label: "Our story", href: "/about" },
  { label: "Find your fit", href: "/size-guide" },
  { label: "Shipping & returns", href: "/policies/shipping-returns" },
  { label: "Get in touch", href: "mailto:hello@mireya.com" },
];

export const aboutHero = {
  image: null as string | null, // wide banner, 21:9, 2400×1029 (e.g. "/about/hero.jpg")
  mobileImage: null as string | null, // phone, 4:5, 1200×1500 — falls back to `image`
  alt: "Mireya campaign",
};

export const aboutHeadline = {
  text: "Designed to make you feel good. It’s so you.",
  script: "every side of you.", // shown in the script font after the headline
};

/** Three photo + text blocks. Photos are portrait 4:5, 1200×1500. */
export const pillars = [
  {
    title: "Thoughtfully designed",
    body: "Every Mireya piece starts on a real body, not a sketch. Lace that sits flat, straps that stay put, colors you’ll want to be seen in.",
    image: null as string | null,
  },
  {
    title: "Made to fit",
    body: "Bras from A to G cups, everything else XS to 3X. We obsess over band stretch, cup depth and wire shape so you don’t have to think about them.",
    image: null as string | null,
  },
  {
    title: "Crafted with care",
    body: "Small runs, soft fabrics, recyclable packaging. What you see is what’s in stock, made with people who are paid properly for their work.",
    image: null as string | null,
  },
];

export const moreTitle = "More from Mireya";

/** Four cards. Photos are 4:5, 1000×1250. */
export const more = [
  { title: "Find your fit", body: "Five quick questions, your perfect size.", cta: "Read more", href: "/size-guide", image: null as string | null },
  { title: "The Journal", body: "Notes on lace, fit and slow mornings.", cta: "Read more", href: "/about", image: null as string | null },
  { title: "Shipping & returns", body: "Free US shipping over $75. Free exchanges.", cta: "Read more", href: "/policies/shipping-returns", image: null as string | null },
  { title: "Get in touch", body: "Questions, fit help, wholesale. We reply within a day.", cta: "Read more", href: "mailto:hello@mireya.com", image: null as string | null },
];

export const closing = {
  text: "Lingerie made to be",
  script: "felt, not just worn.",
  cta: "Shop the collection",
  href: "/",
};
