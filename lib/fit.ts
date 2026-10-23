/** Size & Fit Guide content. Photos go in public/fit/ (steps: portrait 4:5, 1200×1500; hero: wide 21:9, 2400×1029). */

export const fitHero = {
  image: null as string | null, // e.g. "/fit/hero.jpg" — model on the right, text sits left
  title: "Your Guide to a",
  script: "Perfectly Fitting Bra",
};

export const findSize = {
  title: "Find Your Bra Size",
  intro: "In just a few steps, learn how to measure yourself and find your perfect size. All you need is a soft tape measure and a mirror.",
};

export const steps = [
  {
    title: "1. Measure your ribcage / underbust",
    body: "Wrap a measuring tape around your back and bring the ends forward, keeping it directly under your bust and parallel to the floor. Make sure it’s snug but not tight, and breathe out. This number (in inches) gives you your band size.",
    image: null as string | null,
    table: { heading: ["Ribcage (in)", "Band size"], rows: [["25–27", "30"], ["28–29", "32"], ["30–33", "34"], ["34–37", "36"], ["38–41", "38"], ["42–45", "40"]] },
  },
  {
    title: "2. Measure your bust",
    body: "Now wrap the tape around your back and across the fullest part of your bust, keeping it level and snug but not tight. Wear an unpadded bra or nothing for the most accurate number. This number (in inches) helps determine your cup size.",
    image: null as string | null,
    table: null,
  },
  {
    title: "3. Calculate your size",
    body: "Subtract your ribcage measurement from your bust measurement. The difference in inches is your cup size: 1” = A, 2” = B, 3” = C and so on. A 29” ribcage and a 35” bust is a 32D.",
    image: null as string | null,
    table: {
      heading: ["Bust − ribcage (in)", "Cup size"],
      rows: [["1", "A"], ["2", "B"], ["3", "C"], ["4", "D"], ["5", "DD"], ["6", "DDD"], ["7", "G"], ["8", "H"]],
    },
  },
];

export const sisterSize = {
  title: "Between sizes? Try your sister size",
  body: "Every bra size has two “sisters” that hold the same cup volume. Go down a band and up a cup (34C → 32D) if the band feels loose; go up a band and down a cup (34C → 36B) if it feels tight.",
};

export const styles = {
  title: "Find the Right Style for You",
  items: [
    { key: "bralette", name: "Bralette", body: "Soft, lightweight and wire-free, with gentle support. From romantic lace to casual knit, bralettes are easy to wear and made for visible styling." },
    { key: "balconette", name: "Balconette", body: "A square-neck shape with wide-set straps and low-cut cups that sit horizontally across your bust. Lifts and frames for a perky look. Perfect under open necklines." },
    { key: "plunge", name: "Plunge", body: "The deepest V-shaped neckline, with angled cups that push inward and upward. Disappears under low-cut tops and gives a little extra lift at the centre." },
    { key: "demi", name: "Demi", body: "Cups that reveal the top of your breast, halfway between a balconette and a plunge. Lifts and rounds; the most versatile everyday shape." },
    { key: "full", name: "Full Coverage", body: "Taller cups that fully encase your breast tissue for maximum support and no spilling. The one you want to disappear under fitted tops." },
    { key: "wireless", name: "Wireless", body: "Any level of padding, no underwire. Lifts and supports with a wide band and a shaped cup instead, so it’s comfortable all day." },
  ],
};

export const padding = {
  title: "Find the Right Padding for You",
  items: [
    { key: "unlined", name: "Unlined", body: "No foam or pads, just the fabric. Lifts and shapes while showing the natural you. Our lace styles are mostly unlined." },
    { key: "lined", name: "Lightly Lined", body: "A thin layer of foam that covers the nipple and gently rounds your shape without adding size." },
    { key: "pushup", name: "Push-Up", body: "More padding at the bottom of the cup to lift and bring everything together. Sometimes removable for an adjustable lift." },
    { key: "plus2", name: "Add Two Cups", body: "Extra padding that adds the look of up to two cup sizes, for maximum lift and cleavage." },
  ],
};

export const alphaSizes = {
  title: "Panties, lingerie & sleepwear",
  intro: "Everything that isn’t a bra uses XS to 3X. Measure at the fullest part of your hips and the narrowest part of your waist.",
  heading: ["Size", "US size", "Bust (in)", "Waist (in)", "Hips (in)"],
  rows: [
    ["XS", "0–2", "32–33", "24–25", "34–35"],
    ["S", "4–6", "34–35", "26–27", "36–37"],
    ["M", "8–10", "36–37", "28–29", "38–39"],
    ["L", "12–14", "38–40", "30–32", "40–42"],
    ["XL", "16–18", "41–43", "33–35", "43–45"],
    ["2X", "20–22", "44–46", "36–38", "46–48"],
    ["3X", "24–26", "47–49", "39–41", "49–51"],
  ],
};

export const fitFaq = [
  { q: "How should a bra fit?", a: "The band should feel snug around your ribcage and sit level across your back on the loosest hook. The cups should fully contain your breast tissue with no gaps or spilling, and the centre piece between the cups should lie flat against your chest. Straps give light support but shouldn’t dig in." },
  { q: "Why do my bra straps keep slipping?", a: "Slipping straps usually mean the band is too loose or the straps need shortening. A properly fitted band does most of the work, so the straps can sit lightly. If it keeps happening, try a style with closer-set straps such as a plunge." },
  { q: "Will my size be the same across different bra styles?", a: "Yes. Every Mireya bra is sized to its silhouette and fabric, so your size stays the same whether you choose a plunge, balconette or full-coverage. What changes is the look: a plunge creates a deeper neckline, a balconette lifts and rounds, and full coverage smooths with more fabric." },
  { q: "When should I replace my bras?", a: "With regular wear and proper care, most bras last 6 to 12 months. If the band has stretched, the cups have lost their shape or the wire has moved, it’s time for a new one." },
  { q: "Still not sure?", a: "Email hello@mireya.com with your measurements and the style you’re looking at and we’ll recommend a size. Exchanges are free, so there’s no risk in trying." },
];
