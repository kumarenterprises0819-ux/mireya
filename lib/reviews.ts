/**
 * Reviews page content. Until reviews are collected automatically, add them here (newest first).
 * The overall rating and the bars are calculated from this list.
 */
export type Review = { name: string; date: string; rating: 1 | 2 | 3 | 4 | 5; title: string; body: string; featured?: boolean };

export const reviewsPage = {
  hero: {
    image: null as string | null, // left photo, 4:5 or square, 1200×1200 (e.g. "/reviews/hero.jpg")
    script: "Don’t just take our word for it.",
    headline: "Hear what others have to say.",
  },
  trustedLabel: "Verified reviews from real orders",
  cta: { title: "Ready to feel the difference?", button: "Go shopping", href: "/" },
  pageSize: 6, // reviews shown before "Load more"
};

export const reviews: Review[] = [
  { name: "Chloe P.", date: "2026-10-18", rating: 5, title: "Perfect fit!", body: "It was super easy to size myself with the guide. The bras I ordered were a perfect fit and the materials are so soft. I was nervous the lace would be scratchy, but it’s stretchy and comfortable all day.", featured: true },
  { name: "Wendy S.", date: "2026-10-15", rating: 5, title: "Love Mireya", body: "Well made, comfortable and reasonably priced. One strap came loose on a bra and they replaced it immediately, no questions asked." , featured: true },
  { name: "Eric C.", date: "2026-10-12", rating: 5, title: "Great product", body: "Great product and quick delivery. My wife loved everything I got her." },
  { name: "Priya M.", date: "2026-10-09", rating: 4, title: "Beautiful lace", body: "The scarlet set is gorgeous in person. Took one star off because I needed to size down in the band, but the exchange was free and fast." },
  { name: "Dana R.", date: "2026-10-05", rating: 5, title: "Finally a 32G that fits", body: "I’ve never found my size anywhere this pretty. The strappy lace bra holds everything in place and still looks like lingerie, not a sports bra." },
  { name: "Maya T.", date: "2026-09-30", rating: 5, title: "The babydoll is a dream", body: "Sheer but not see-through, and the matching thong is included. Wore it on our anniversary and it was a hit." },
  { name: "Jess K.", date: "2026-09-26", rating: 3, title: "Pretty, runs small", body: "Lovely colour and packaging. The bow bra ran a little small in the cup for me. Customer service helped me swap it." },
  { name: "Olivia B.", date: "2026-09-21", rating: 5, title: "Soft nights", body: "The satin slip is the softest thing I own. Washes well, no pilling after a month." },
  { name: "Sam L.", date: "2026-09-14", rating: 4, title: "Great gift", body: "Bought a set for my partner. Came in a lovely box and she loved it. Shipping took five days to Texas." },
];
