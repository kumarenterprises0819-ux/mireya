/**
 * Desktop navigation + hover menus. Edit labels and links here.
 * Links like "/shop?c=bras" filter by category; add "&q=lace" style params later when subcategories exist.
 */
export type MenuColumn = { title: string; links: { label: string; href: string; bold?: boolean }[] };
export type MenuItem = { label: string; href: string; columns?: MenuColumn[] };

export const NAV: MenuItem[] = [
  {
    label: "sale",
    href: "/shop?f=sale",
    columns: [
      {
        title: "Shop by category",
        links: [
          { label: "All: up to 40% off", href: "/shop?f=sale", bold: true },
          { label: "Bras", href: "/shop?c=bras" },
          { label: "Lingerie", href: "/shop?c=sets" },
          { label: "Panties", href: "/shop?c=bottoms" },
          { label: "Swimwear", href: "/shop?c=swim" },
          { label: "Sleep & lounge", href: "/shop?c=sleepwear" },
        ],
      },
      { title: "Shop by size", links: [{ label: "Plus", href: "/shop?f=sale" }] },
    ],
  },
  {
    label: "new",
    href: "/shop?f=new",
    columns: [
      {
        title: "Styles",
        links: [
          { label: "All", href: "/shop?f=new", bold: true },
          { label: "Bras", href: "/shop?c=bras" },
          { label: "Lingerie", href: "/shop?c=sets" },
          { label: "Sleep & lounge", href: "/shop?c=sleepwear" },
          { label: "Panties", href: "/shop?c=bottoms" },
        ],
      },
      { title: "Shop by size", links: [{ label: "Plus", href: "/shop?f=new" }] },
    ],
  },
  {
    label: "bestsellers",
    href: "/shop?f=best",
    columns: [
      {
        title: "Styles",
        links: [
          { label: "All", href: "/shop?f=best", bold: true },
          { label: "Bras", href: "/shop?c=bras" },
          { label: "Lingerie", href: "/shop?c=sets" },
          { label: "Swim", href: "/shop?c=swim" },
          { label: "Sleep & lounge", href: "/shop?c=sleepwear" },
          { label: "Panties", href: "/shop?c=bottoms" },
        ],
      },
      { title: "Shop by size", links: [{ label: "Plus", href: "/shop?f=best" }] },
    ],
  },
  {
    label: "bras",
    href: "/shop?c=bras",
    columns: [
      {
        title: "Styles",
        links: [
          { label: "All bras: A–G cups", href: "/shop?c=bras", bold: true },
          { label: "Balconette", href: "/shop?c=bras" },
          { label: "Wireless", href: "/shop?c=bralettes" },
          { label: "Demi", href: "/shop?c=bras" },
          { label: "Plunge", href: "/shop?c=bras" },
          { label: "Full coverage", href: "/shop?c=bras" },
          { label: "T-shirt", href: "/shop?c=bras" },
          { label: "Strapless", href: "/shop?c=bras" },
          { label: "Bralette", href: "/shop?c=bralettes" },
        ],
      },
      {
        title: "Padding",
        links: [
          { label: "Push-up", href: "/shop?c=bras" },
          { label: "Lightly lined", href: "/shop?c=bras" },
          { label: "Unlined", href: "/shop?c=bras" },
        ],
      },
      {
        title: "Collections",
        links: [
          { label: "Bras up to 40% off", href: "/shop?f=sale", bold: true },
          { label: "Scarlet collection", href: "/shop?c=bras" },
          { label: "Stretch lace", href: "/shop?c=bras" },
          { label: "Bra bestsellers", href: "/shop?f=best" },
          { label: "Find your fit", href: "/size-guide" },
        ],
      },
    ],
  },
  {
    label: "lingerie",
    href: "/shop?c=sets",
    columns: [
      {
        title: "Styles",
        links: [
          { label: "All lingerie: XS–3X", href: "/shop?c=sets", bold: true },
          { label: "Corsets and bustiers", href: "/shop?c=sets" },
          { label: "Babydolls and slips", href: "/shop?c=sleepwear" },
          { label: "Teddies and bodysuits", href: "/shop?c=sets" },
          { label: "Cami sets", href: "/shop?c=sets" },
        ],
      },
      { title: "Shop by size", links: [{ label: "Plus", href: "/shop?c=sets" }] },
      {
        title: "Collections",
        links: [
          { label: "Lingerie up to 40% off", href: "/shop?f=sale", bold: true },
          { label: "Lace lingerie", href: "/shop?c=sets" },
          { label: "Red lingerie", href: "/shop?c=sets" },
          { label: "Bridal lingerie", href: "/shop?c=sets" },
        ],
      },
    ],
  },
  {
    label: "sleep & lounge",
    href: "/shop?c=sleepwear",
    columns: [
      {
        title: "Styles",
        links: [
          { label: "All sleep & lounge: XS–3X", href: "/shop?c=sleepwear", bold: true },
          { label: "PJ and cami sets", href: "/shop?c=sleepwear" },
          { label: "Slips and dresses", href: "/shop?c=sleepwear" },
          { label: "Robes", href: "/shop?c=sleepwear" },
        ],
      },
      {
        title: "Fabrics",
        links: [
          { label: "Cozy plush", href: "/shop?c=sleepwear" },
          { label: "Soft knit", href: "/shop?c=sleepwear" },
          { label: "Satin", href: "/shop?c=sleepwear" },
        ],
      },
      { title: "Collections", links: [{ label: "Sleep & lounge up to 40% off", href: "/shop?f=sale", bold: true }, { label: "The Cozy Shop", href: "/shop?c=sleepwear" }] },
    ],
  },
  {
    label: "panties",
    href: "/shop?c=bottoms",
    columns: [
      {
        title: "Styles",
        links: [
          { label: "All panties: XS–3X", href: "/shop?c=bottoms", bold: true },
          { label: "Bikini and cheeky", href: "/shop?c=bottoms" },
          { label: "Strappy", href: "/shop?c=bottoms" },
          { label: "Thong", href: "/shop?c=bottoms" },
          { label: "High brief", href: "/shop?c=bottoms" },
          { label: "Hipster and boyshorts", href: "/shop?c=bottoms" },
        ],
      },
      { title: "Shop by size", links: [{ label: "Plus", href: "/shop?c=bottoms" }] },
      { title: "Collections", links: [{ label: "Romantic lace", href: "/shop?c=bottoms" }, { label: "Cotton", href: "/shop?c=bottoms" }] },
    ],
  },
  {
    label: "swim",
    href: "/shop?c=swim",
    columns: [
      {
        title: "Styles",
        links: [
          { label: "All swim: A–G cups", href: "/shop?c=swim", bold: true },
          { label: "Bikini tops", href: "/shop?c=swim" },
          { label: "Bikini bottoms", href: "/shop?c=swim" },
          { label: "One-piece", href: "/shop?c=swim" },
          { label: "Cover up", href: "/shop?c=swim" },
        ],
      },
      { title: "Collections", links: [{ label: "Swim up to 40% off", href: "/shop?f=sale", bold: true }] },
    ],
  },
];
