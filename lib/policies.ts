/**
 * Store policies. Edit the text here, and replace [bracketed] placeholders with your details.
 * These are starting points, not legal advice. Have a lawyer review before launch.
 */
export const policies: Record<string, { title: string; updated: string; sections: { heading: string; body: string[] }[] }> = {
  "shipping-returns": {
    title: "Shipping and returns",
    updated: "October 2026",
    sections: [
      {
        heading: "Where we ship",
        body: [
          "We currently ship to all 50 US states. Orders are shipped from our fulfillment partner and arrive within the delivery window shown at checkout.",
          "Standard shipping is free on orders of $75 or more. Below that, a flat rate is shown at checkout.",
        ],
      },
      {
        heading: "Duties and taxes",
        body: [
          "All prices include any import duties. You will never be asked to pay extra at the door. Sales tax is calculated at checkout where required.",
        ],
      },
      {
        heading: "Exchanges and returns",
        body: [
          "Wrong size? We offer free exchanges within 30 days of delivery on unworn items with all tags and the hygiene liner intact.",
          "For hygiene reasons, bottoms, bodysuits and sleepwear that have been worn or washed cannot be returned or exchanged. Bras and bralettes may be tried on over your own underwear.",
          "To start an exchange, email [hello@yourdomain.com] with your order number and the size you need. We will send a prepaid label and ship the new size as soon as the original is scanned by the carrier.",
          "Refunds to the original payment method are available for unworn items within 14 days of delivery, less the original shipping cost where applicable.",
        ],
      },
      {
        heading: "Damaged or wrong items",
        body: [
          "If anything arrives damaged or isn't what you ordered, email us within 7 days with a photo and we will replace it at no cost.",
        ],
      },
    ],
  },
  privacy: {
    title: "Privacy policy",
    updated: "October 2026",
    sections: [
      {
        heading: "What we collect",
        body: [
          "When you order, we collect your name, email, shipping address and order details. Payment details are collected and stored by Stripe, our payment processor; we never see your full card number.",
          "If you join our list, we store your email address. We use cookies and similar technologies for the shopping bag, site analytics and advertising measurement (such as the Meta Pixel).",
        ],
      },
      {
        heading: "How we use it",
        body: [
          "To process and ship your order, send order updates, answer support requests, and (if you opted in) send marketing emails you can unsubscribe from at any time.",
          "We share data only with the services that run the store: Stripe (payments), our hosting and database providers, our shipping carriers, and our email provider.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "You can ask us to see, correct or delete your personal data at any time by emailing [hello@yourdomain.com]. California residents have additional rights under the CCPA, including the right to know and to opt out of the sale or sharing of personal information. We do not sell your data.",
        ],
      },
      {
        heading: "Contact",
        body: ["[Your LLC name], [address]. Email [hello@yourdomain.com]."],
      },
    ],
  },
  terms: {
    title: "Terms of service",
    updated: "October 2026",
    sections: [
      {
        heading: "Using this site",
        body: [
          "By placing an order you agree to these terms. You must be 18 or older to purchase. All prices are in US dollars.",
          "We reserve the right to cancel any order, for example if an item is out of stock or a price was listed in error. If we cancel, you will receive a full refund.",
        ],
      },
      {
        heading: "Products",
        body: [
          "Colors may appear slightly different on screen. Sizing is described in our size guide; measurements are approximate.",
        ],
      },
      {
        heading: "Limitation of liability",
        body: [
          "To the fullest extent permitted by law, our liability for any claim related to an order is limited to the amount you paid for that order.",
        ],
      },
      {
        heading: "Governing law",
        body: ["These terms are governed by the laws of the State of [your LLC's state], United States."],
      },
    ],
  },
};
