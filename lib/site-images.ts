import { supabaseAdmin, supabasePublic } from "./supabase";

/**
 * Every editable image/video slot on the site. The admin "Site images" page lists these;
 * uploaded files are stored in Supabase storage and the URL saved in `site_images`.
 * Pages call `getSiteImages()` and use `img(slots, "home.hero", fallback)`.
 */
export type Slot = { key: string; label: string; hint: string; video?: boolean };
export type SlotGroup = { title: string; slots: Slot[] };

export const SLOT_GROUPS: SlotGroup[] = [
  {
    title: "Home page",
    slots: [
      { key: "home.welcome", label: "Welcome pop-up photo", hint: "4:3 · 1200×900" },
      { key: "home.hero", label: "Hero banner (desktop)", hint: "16:9 · 2400×1350 · model on the left, text sits right" },
      { key: "home.hero.mobile", label: "Hero banner (phone)", hint: "4:5 · 1200×1500" },
      { key: "home.feature", label: "Feature banner (desktop)", hint: "21:9 · 2400×1029" },
      { key: "home.feature.mobile", label: "Feature banner (phone)", hint: "4:5 · 1200×1500" },
      { key: "home.cozy", label: "Cozy Shop photo", hint: "Square · 1200×1200" },
      { key: "home.cat.bras", label: "Category tile · Bras", hint: "4:5 · 800×1000" },
      { key: "home.cat.bralettes", label: "Category tile · Bralettes", hint: "4:5 · 800×1000" },
      { key: "home.cat.bottoms", label: "Category tile · Panties", hint: "4:5 · 800×1000" },
      { key: "home.cat.sets", label: "Category tile · Sets", hint: "4:5 · 800×1000" },
      { key: "home.cat.sleepwear", label: "Category tile · Sleep & lounge", hint: "4:5 · 800×1000" },
      { key: "home.edit", label: "The Mireya Edit banner", hint: "21:9 · 2400×1029" },
      { key: "home.campaign", label: "Campaign image", hint: "21:9 · 2400×1029" },
      { key: "home.fit", label: "Fit quiz GIF / image", hint: "Square · 1000×1000 · GIF allowed" },
      { key: "home.landed.1", label: "Just landed · video 1", hint: "9:16 · 720×1280 · MP4 under 3 MB", video: true },
      { key: "home.landed.1.poster", label: "Just landed · poster 1", hint: "9:16 · 720×1280" },
      { key: "home.landed.2", label: "Just landed · video 2", hint: "9:16 · MP4", video: true },
      { key: "home.landed.2.poster", label: "Just landed · poster 2", hint: "9:16" },
      { key: "home.landed.3", label: "Just landed · video 3", hint: "9:16 · MP4", video: true },
      { key: "home.landed.3.poster", label: "Just landed · poster 3", hint: "9:16" },
      { key: "home.landed.4", label: "Just landed · video 4", hint: "9:16 · MP4", video: true },
      { key: "home.landed.4.poster", label: "Just landed · poster 4", hint: "9:16" },
    ],
  },
  {
    title: "About page",
    slots: [
      { key: "about.hero", label: "Campaign banner (desktop)", hint: "21:9 · 2400×1029" },
      { key: "about.hero.mobile", label: "Campaign banner (phone)", hint: "4:5 · 1200×1500" },
      { key: "about.pillar.1", label: "Thoughtfully designed", hint: "4:5 · 1200×1500" },
      { key: "about.pillar.2", label: "Made to fit", hint: "4:5 · 1200×1500" },
      { key: "about.pillar.3", label: "Crafted with care", hint: "4:5 · 1200×1500" },
      { key: "about.more.1", label: "Card · Find your fit", hint: "4:5 · 1000×1250" },
      { key: "about.more.2", label: "Card · The Journal", hint: "4:5 · 1000×1250" },
      { key: "about.more.3", label: "Card · Shipping & returns", hint: "4:5 · 1000×1250" },
      { key: "about.more.4", label: "Card · Get in touch", hint: "4:5 · 1000×1250" },
    ],
  },
  {
    title: "Size & fit guide",
    slots: [
      { key: "fit.hero", label: "Hero banner", hint: "21:9 · 2400×1029 · model on the right" },
      { key: "fit.step.1", label: "Step 1 · ribcage", hint: "4:5 · 1200×1500" },
      { key: "fit.step.2", label: "Step 2 · bust", hint: "4:5 · 1200×1500" },
      { key: "fit.step.3", label: "Step 3 · calculate", hint: "4:5 · 1200×1500" },
    ],
  },
  {
    title: "Other pages",
    slots: [
      { key: "reviews.hero", label: "Reviews page photo", hint: "Square or 4:5 · 1200×1200" },
      { key: "wishlist.hero", label: "Favorites empty-state photo", hint: "21:9 · 2400×1029" },
      { key: "shop.tile.all", label: "Shop tile · Shop all", hint: "4:5 · 800×1000" },
      { key: "shop.tile.bras", label: "Shop tile · Bras", hint: "4:5 · 800×1000" },
      { key: "shop.tile.bottoms", label: "Shop tile · Panties", hint: "4:5 · 800×1000" },
      { key: "shop.tile.sets", label: "Shop tile · Lingerie", hint: "4:5 · 800×1000" },
      { key: "shop.tile.swim", label: "Shop tile · Swimwear", hint: "4:5 · 800×1000" },
      { key: "shop.tile.sleepwear", label: "Shop tile · Sleep & lounge", hint: "4:5 · 800×1000" },
    ],
  },
];

export type SiteImages = Record<string, string>;

const CONFIGURED = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** All uploaded slot URLs. Empty object in demo mode / before Supabase is connected. */
export async function getSiteImages(): Promise<SiteImages> {
  if (!CONFIGURED) return {};
  try {
    const { data } = await supabasePublic().from("site_images").select("key, url");
    return Object.fromEntries((data ?? []).map((r) => [r.key, r.url]));
  } catch {
    return {};
  }
}

/** Uploaded image for a slot, else the fallback from the content file. */
export function img(slots: SiteImages, key: string, fallback: string | null = null) {
  return slots[key] ?? fallback;
}

export async function setSiteImage(key: string, url: string | null) {
  const sb = supabaseAdmin();
  if (!url) return sb.from("site_images").delete().eq("key", key);
  return sb.from("site_images").upsert({ key, url, updated_at: new Date().toISOString() });
}
