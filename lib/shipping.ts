/** Shipping, Exchanges & Returns page. Edit prices, timings and wording here. */
export const shipping = {
  title: "Shipping, Exchanges & Returns",
  pillars: [
    { icon: "truck", title: "Free Standard Shipping", body: "Free standard shipping on all US orders of $75 or more. Below that, a flat $6.95." },
    { icon: "swap", title: "Easy Exchanges", body: "Free size exchanges on US orders within 30 days. Final-sale items can be exchanged for the same style in a different size while stock lasts." },
    { icon: "box", title: "Easy Returns", body: "Unworn items with tags can be returned for a refund within 14 days of delivery. No restocking fee." },
  ],
  processing: {
    heading: "Shipping & processing times",
    body: "We process orders Monday through Friday, excluding US holidays. Orders usually ship within 1–2 business days. Once your order ships, we email you a tracking link; you can also find it in your order confirmation.",
  },
  table: {
    heading: "Shipping options",
    columns: ["Orders under $75", "Orders $75+"],
    rows: [
      { name: "Standard shipping", note: "5–8 business days", values: ["$6.95", "FREE"] },
      { name: "Priority shipping", note: "3–5 business days", values: ["$9.95", "$9.95"] },
      { name: "Express shipping", note: "2–3 business days", values: ["$14.95", "$14.95"] },
    ],
  },
  sections: [
    {
      heading: "Free shipping",
      paras: [
        "**Orders of $75 or more ship free with standard shipping anywhere in the US.** The $75 is the merchandise total after any discount codes are applied; taxes and shipping don’t count toward it.",
        "Orders under $75 pay $6.95 for standard shipping. We ship to all 50 states, including PO boxes and APO/FPO addresses. International shipping isn’t available yet.",
        "All prices include any import duties. You will never be asked to pay extra on delivery.",
      ],
    },
    {
      heading: "Easy returns",
      paras: [
        "**Didn’t love it? Return it within 14 days of delivery for a full refund to your original payment method.** Items must be unwashed, unworn and in original condition with the garment tag and hygiene liner attached.",
        "For hygiene reasons, panties, bodysuits and sleepwear that have been worn or washed cannot be returned. Items marked final sale are not returnable but can be exchanged for size.",
        "Once your return arrives we process it within 3 business days; your bank may take a further 5–10 days to show the refund. The original shipping charge, if any, is not refunded.",
      ],
    },
    {
      heading: "Easy exchanges",
      paras: [
        "**Wrong size? Exchange it free within 30 days of delivery** for the same style in a different size or color, subject to stock.",
        "Email hello@mireya.com with your order number and the size you need. We send a prepaid return label the same day and ship the replacement as soon as the carrier scans your return, so you’re rarely without it for more than a week.",
        "Bras and bralettes can be tried on over your own underwear with tags attached and still be exchanged.",
      ],
    },
    {
      heading: "Damaged or wrong item",
      paras: [
        "If anything arrives damaged, faulty or not what you ordered, email us within 7 days with a photo and we’ll send a replacement or refund straight away, shipping on us.",
      ],
    },
  ],
  help: {
    heading: "Help center",
    body: "For anything else, email hello@mireya.com. We reply within one business day, Monday to Friday.",
  },
};
