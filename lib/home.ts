/**
 * Home page content. Edit words and image paths here; the layout lives in app/page.tsx.
 *
 * Images: put files in the `public` folder on GitHub (e.g. public/home/hero.jpg) and
 * reference them as "/home/hero.jpg". Leave a slot as null to show a placeholder.
 */

/** Thin bar above the header. Set `show: false` to hide it. */
export const promoBar = {
  show: false,
  text: "Up to 40% off select styles",
  linkLabel: "See details",
  href: "/shop?f=sale",
};

/**
 * Sitewide sale shown on product pages. When `active`, every product shows a struck-out
 * "was" price (its own compare-at price if set, otherwise worked out from `pct`) and the label.
 * Set `active: false` to only show discounts on products that have a compare-at price.
 */
export const sitewideSale = {
  active: true,
  pct: 50,
  label: "OFF Sitewide",
};

/** Welcome pop-up (first visit). Set `show: false` to turn off. Photo: 4:5 or square, 1200×1200. */
export const welcome = {
  show: true,
  image: null as string | null,
  eyebrow: "Welcome to Mireya",
  title: "Extra 15% off",
  body: "We\u2019re happy you\u2019re here. Drop your email for an extra 15% off your first order when you sign up for emails.",
  note: "New subscribers only. One per customer.",
  cta: "Sign up for 15% off",
  code: "WELCOME15", // shown after signing up
};

/** Small "Savings available" strip shown under the header on phones. Set to null to hide. */
export const savingsStrip = null as
  | { text: string; linkLabel: string; href: string }
  | null;

export const hero = {
  // "image" = the photo already contains the text, show it alone (current banner).
  // "overlay" = show eyebrow/headline/chips on top of the photo.
  mode: "overlay" as "image" | "overlay",
  eyebrow: "Holiday savings",
  headline: "Up to 40% off",
  sub: "Select styles, previously marked.",
  image: "/home/hero.jpg" as string | null, // desktop: 16:9, 2400×1350; model on the left, text goes top-right
  mobileImage: null as string | null, // phone: portrait 4:5, 1200×1500 (e.g. "/home/hero-mobile.jpg"); falls back to `image`
  textOnImage: "light" as "dark" | "light", // set to "light" when your photo is dark so text turns white
  chips: [
    { label: "Bras from $25", href: "/shop?c=bras" },
    { label: "Sleep & lounge from $30", href: "/shop?c=sleepwear" },
    { label: "Panties from $12", href: "/shop?c=bottoms" },
    { label: "Sets from $40", href: "/shop?c=sets" },
  ],
};

export const sections = {
  onRepeat: { title: "On repeat" },
  mostLoved: { title: "Our most loved styles" },
  fallFor: { title: "Styles to fall for" },
  justLanded: { title: "Just landed", cta: "Shop new arrivals", href: "/shop?f=new" },
};

/** Banner between "On repeat" and the row below it. Separate photos for desktop (wide) and phone (tall). */
export const featureBanner = {
  image: null as string | null, // desktop: 16:9 or wider, 2400×1350 (e.g. "/home/feature.jpg")
  mobileImage: null as string | null, // phone: tall portrait 4:5, 1200×1500 (e.g. "/home/feature-mobile.jpg"); falls back to `image`
  href: "/shop?f=new",
  alt: "New arrivals",
};

/** Product row under that banner. */
export const featureRow = { title: "Early access", href: "/shop?f=new" };

export const cozyShop = {
  title: "The Cozy Shop",
  body: "for soft nights and slow mornings.",
  cta: "Shop the cozy",
  href: "/shop?c=sleepwear",
  image: "/home/cozy.webp" as string | null, // right-hand photo, roughly square, 1000px+
};

export const categories = [
  { label: "Bras", href: "/shop?c=bras", image: null as string | null },
  { label: "Bralettes", href: "/shop?c=bralettes", image: null as string | null },
  { label: "Panties", href: "/shop?c=bottoms", image: null as string | null },
  { label: "Sets", href: "/shop?c=sets", image: null as string | null },
  { label: "Sleep & lounge", href: "/shop?c=sleepwear", image: null as string | null },
];

export const edit = {
  title: "The Mireya Edit",
  sub: "Our signature pieces, back in new colors and even more lace",
  image: "/home/edit.webp" as string | null, // wide campaign image, 21:9, 2400×1029
  primary: { label: "Explore the Campaign", href: "/shop?f=new" },
  secondary: { label: "Shop the edit", href: "/shop" },
};

export const campaignImage = null as string | null; // second full-width image, 1600×800

export const fitQuiz = {
  title: "Your Perfect Fit",
  italic: "is Closer Than You Think",
  body: "Answer five quick questions & we\u2019ll match you with styles made for your shape.",
  cta: "Find my fit",
  href: "/size-guide",
  // Animated GIF (or a still image). On phones it shows square at the top; on desktop on the right. e.g. "/home/fit.gif"
  image: null as string | null,
};

/**
 * "Just landed": a row of tall 9:16 cards that play vertical videos (muted, looping, like Reels).
 * Put files in public/home/ — e.g. video: "/home/landed-1.mp4", poster: "/home/landed-1.jpg" (shown before the video loads).
 * Leave video null to show the poster only; leave both null for a placeholder. Keep each video under ~3 MB, 720×1280.
 */
export const justLanded: { video: string | null; poster: string | null; href: string }[] = [
  { video: null, poster: null, href: "/shop?f=new" },
  { video: null, poster: null, href: "/shop?f=new" },
  { video: null, poster: null, href: "/shop?f=new" },
  { video: null, poster: null, href: "/shop?f=new" },
];

export const gifts = {
  title: "Gifts She\u2019ll Actually Love",
  body: "Cozy sleep sets, soft lace, little luxuries. Find the perfect something for everyone on your list.",
  cta: "Shop gifts",
  href: "/shop?c=sets",
};

export const trust = [
  { title: "Free Shipping", body: "On US orders $75+" },
  { title: "Free Returns", body: "Within 30 days of delivery" },
];

export const tagline = "Made to be felt, not just worn.";
