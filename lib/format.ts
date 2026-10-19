export function money(cents: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100);
}

export const CATEGORY_LABELS: Record<string, string> = {
  bras: "Bras",
  bralettes: "Bralettes",
  sets: "Sets",
  bottoms: "Bottoms",
  sleepwear: "Sleepwear",
};

export function orderNumberLabel(n: number) {
  return `#M${String(n).padStart(5, "0")}`;
}
