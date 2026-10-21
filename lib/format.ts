export function money(cents: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100);
}

/** "USD 30.00" style, as used on product cards. */
export function moneyCode(cents: number) {
  return `USD ${(cents / 100).toFixed(2)}`;
}

export const CATEGORY_LABELS: Record<string, string> = {
  bras: "Bras",
  bralettes: "Bralettes",
  sets: "Sets",
  bottoms: "Panties",
  sleepwear: "Sleep & lounge",
  swim: "Swim",
};

export function orderNumberLabel(n: number) {
  return `#M${String(n).padStart(5, "0")}`;
}

/** Approximate color dot for a color name. Add your own color names here. */
export function swatchHex(color: string) {
  const c = color.toLowerCase();
  const table: [string, string][] = [
    ["black", "#1a1a1a"], ["ivory", "#f3ead9"], ["white", "#ffffff"], ["cream", "#f3ead9"],
    ["plum", "#5e1b4a"], ["wine", "#5e1b33"], ["burgundy", "#6b1f2e"], ["red", "#b3202e"],
    ["rosewood", "#9a5a63"], ["dusty rose", "#d9a3ad"], ["rose", "#e4486f"], ["pink", "#f2a9bd"],
    ["blush", "#f1c6cc"], ["nude", "#d9b8a3"], ["sand", "#e4d2c2"], ["beige", "#d9c3ad"],
    ["navy", "#1f2a4a"], ["blue", "#4a6fa5"], ["sky", "#a9c6e8"], ["green", "#3f6b4f"],
    ["sage", "#9fb59a"], ["olive", "#6b6b3a"], ["lavender", "#c3b1e1"], ["purple", "#6a4c93"],
    ["grey", "#9a9a9a"], ["gray", "#9a9a9a"], ["charcoal", "#444444"], ["brown", "#6b4a3a"],
    ["chocolate", "#4a2c22"], ["gold", "#c9a227"], ["silver", "#c0c0c0"],
  ];
  for (const [name, hex] of table) if (c.includes(name)) return hex;
  return "#d4b5bc";
}
