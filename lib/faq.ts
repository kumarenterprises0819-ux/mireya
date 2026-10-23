/** FAQ page content. Edit questions and answers here; groups become the side menu. */
export const faqIntro = {
  title: "Frequently asked questions",
  sub: "Sizing, shipping, returns and everything in between. Can’t find it? Email us at hello@mireya.com and we’ll reply within a day.",
};

export const faqGroups: { title: string; items: { q: string; a: string }[] }[] = [
  {
    title: "Sizing & fit",
    items: [
      { q: "How do I find my bra size?", a: "Measure snugly under your bust for your band (round to the nearest even number), then around the fullest part of your bust. Each inch of difference is one cup size: 1” = A, 2” = B, 3” = C, 4” = D, 5” = DD, 6” = DDD. Our size guide has the full chart and a step-by-step video." },
      { q: "What sizes do you carry?", a: "Bras run from 30 to 40 bands in A to G cups. Panties, lingerie and sleepwear run XS to 3X." },
      { q: "I’m between sizes. What should I pick?", a: "For bras, go with the smaller band and the larger cup (your “sister size”). For panties and sleepwear, size up for a relaxed fit or down for a closer fit. Exchanges are free, so you can always swap." },
      { q: "Do the lace pieces run small?", a: "Our stretch lace is true to size. Satin pieces have less give, so if you prefer a looser feel in satin, size up." },
      { q: "Can I try bras on and still exchange them?", a: "Yes. Try bras and bralettes on over your own underwear with the tags on. If the fit isn’t right, exchange within 30 days." },
    ],
  },
  {
    title: "Orders & payment",
    items: [
      { q: "Which payment methods do you accept?", a: "Visa, Mastercard, American Express, Discover, Apple Pay and Google Pay. All payments are processed securely by Stripe; we never see or store your card number." },
      { q: "Can I change or cancel my order?", a: "Email hello@mireya.com with your order number as soon as possible. We can change or cancel an order until it’s been packed, usually within a few hours of ordering." },
      { q: "Do you charge sales tax?", a: "Sales tax is added at checkout where your state requires it. Prices shown on the site are before tax." },
      { q: "Can I use more than one discount code?", a: "One code per order. Sale prices and promo codes can’t be combined unless the promotion says otherwise." },
      { q: "Do you offer gift cards?", a: "Digital gift cards are coming soon. Join the list at the bottom of the page and we’ll let you know." },
    ],
  },
  {
    title: "Shipping",
    items: [
      { q: "Where do you ship?", a: "To all 50 US states. International shipping isn’t available yet." },
      { q: "How much is shipping?", a: "Standard shipping is free on orders of $75 or more. Below that, a flat $6.95." },
      { q: "How long does delivery take?", a: "Orders ship within 1–2 business days. Standard delivery takes 5–8 business days; expedited options are shown at checkout. You’ll get a tracking link by email as soon as your order ships." },
      { q: "Will I pay customs or duties?", a: "No. All prices include any import duties. You will never be asked to pay extra at the door." },
      { q: "Is the packaging discreet?", a: "Yes. Orders arrive in a plain outer box with no mention of lingerie, and the inside is a tissue-wrapped Mireya box." },
    ],
  },
  {
    title: "Returns & exchanges",
    items: [
      { q: "What is your return policy?", a: "Free exchanges within 30 days of delivery on unworn items with all tags and the hygiene liner intact. Refunds to the original payment method within 14 days of delivery, less the original shipping cost where applicable." },
      { q: "Which items can’t be returned?", a: "For hygiene reasons, panties, bodysuits and sleepwear that have been worn or washed can’t be returned or exchanged. Sale items marked “final sale” are not returnable." },
      { q: "How do I start a return or exchange?", a: "Email hello@mireya.com with your order number and the size or style you need. We’ll send a prepaid label and ship the replacement as soon as the carrier scans your return." },
      { q: "When will I get my refund?", a: "Refunds are issued within 3 business days of your return arriving. Your bank may take a further 5–10 days to show it." },
    ],
  },
  {
    title: "Products & care",
    items: [
      { q: "How should I wash lingerie?", a: "Hook bras closed, place them in a mesh bag and wash cold on a delicate cycle with mild detergent. No fabric softener, and never the dryer: lay flat or hang to dry." },
      { q: "Where are your pieces made?", a: "Mireya is designed in-house and made in small runs by our partner workshop in India, where every worker is paid a fair wage. Each piece is checked by hand before it ships." },
      { q: "Are your fabrics sustainable?", a: "We make in small quantities to avoid overproduction, use recyclable plastic-free packaging, and are moving our lace and satin to recycled fibres through 2027." },
      { q: "Will a sold-out size come back?", a: "Usually, yes. Open the product, pick your size and join the waitlist; we’ll email you the moment it’s restocked." },
    ],
  },
  {
    title: "Account & privacy",
    items: [
      { q: "Do I need an account to order?", a: "No. You can check out as a guest. Your order confirmation and tracking are sent by email." },
      { q: "How do I track my order?", a: "Use the tracking link in your shipping email. If you can’t find it, email hello@mireya.com with your order number." },
      { q: "How is my data used?", a: "Only to fulfil your order and, if you’ve opted in, to send you our emails. We never sell personal information. See our Privacy Policy for the full details." },
    ],
  },
];
