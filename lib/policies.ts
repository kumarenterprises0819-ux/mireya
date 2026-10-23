/**
 * Legal pages: /policies/terms, /policies/privacy, /policies/text-terms, /policies/do-not-sell.
 * Written for Mireya (not legal advice — have a US lawyer review before launch).
 * Replace the [bracketed] placeholders with your details.
 *
 * Each section: heading, optional one-line `summary` (shown underlined, like a plain-English intro),
 * `body` paragraphs, and optional lettered `items` ({ title, body }).
 */
export type PolicySection = { heading: string; summary?: string; body?: string[]; items?: { title: string; body: string }[] };
export type Policy = { title: string; updated: string; intro?: string[]; notice?: string; sections: PolicySection[] };

const CO = "[Your LLC name]";
const EMAIL = "hello@mireya.com";
const STATE = "[your LLC’s state]";

export const policies: Record<string, Policy> = {
  terms: {
    title: "Terms of Use",
    updated: "October 23, 2026",
    intro: [
      "Please read this agreement carefully. It sets out the legally binding terms for your use of the Mireya website and for the products you buy through it.",
    ],
    notice:
      "THIS AGREEMENT INCLUDES A BINDING ARBITRATION AGREEMENT AND A CLASS ACTION WAIVER THAT AFFECT YOUR RIGHTS. DISPUTES MUST BE RESOLVED IN INDIVIDUAL ARBITRATION OR SMALL CLAIMS COURT, WITH THE LIMITED EXCEPTIONS SET OUT IN SECTION 12.",
    sections: [
      {
        heading: "Privacy",
        body: [
          `Your use of the site is also subject to our Privacy Policy, which is part of these Terms. It explains what information we collect and how we use it.`,
        ],
      },
      {
        heading: "Overview",
        body: [
          `These Terms of Use (“Terms”) apply to everyone who visits or buys from mireya.com and any related pages, emails or online services we operate that link to these Terms (together, the “Service”). The Service is provided by ${CO}, a US limited liability company (“Mireya”, “we”, “our” or “us”).`,
          "By using the Service you agree to these Terms and to any additional terms we post, such as our Shipping, Exchanges & Returns policy and our Text Terms. If you do not agree, please do not use the Service.",
          "Each section below starts with a short plain-English summary. The summaries are there to help; the full text is what governs.",
        ],
      },
      {
        heading: "1. Our content and your limited license",
        summary: "Everything on the site belongs to us or our licensors. You may use it for personal shopping, nothing more.",
        items: [
          { title: "Content.", body: "The Service contains photographs, product descriptions, text, graphics, logos, designs, the Mireya name and wordmark, software and the overall look and feel of the site (together, “Content”)." },
          { title: "Ownership.", body: "The Service and all Content are owned by Mireya or our licensors and are protected by US and international copyright, trademark and other intellectual-property laws." },
          { title: "Limited license.", body: "We grant you a limited, revocable, non-transferable licence to view the Service and to use the Content for your own personal, non-commercial shopping. This licence gives you no ownership of any Content and can be ended by us at any time." },
          { title: "Rights of others.", body: "You must respect the intellectual-property and privacy rights of Mireya and of others when using the Service. Unauthorised use may expose you to civil or criminal liability." },
        ],
      },
      {
        heading: "2. Using the Service responsibly",
        summary: "Don’t misuse the site, scrape it, interfere with it, or use it if you are under 18.",
        items: [
          { title: "Age.", body: "You must be at least 18 years old, or the age of majority where you live, to buy from the Service." },
          { title: "Restrictions.", body: "You agree not to: use the Service for any unlawful purpose; copy, scrape, crawl or harvest any Content or data (including by bots or automated tools); reverse-engineer, interfere with or circumvent any part of the Service or its security; use our name, logo or Content to suggest an association with Mireya; or attempt to gain unauthorised access to any system or other users’ data." },
          { title: "Availability.", body: "We may change, suspend or discontinue any part of the Service at any time without notice or liability." },
        ],
      },
      {
        heading: "3. Orders, prices and payment",
        summary: "Prices are in US dollars. An order is accepted when we ship it. We can cancel orders with pricing or stock errors and will refund you in full.",
        items: [
          { title: "Prices.", body: "All prices are shown in US dollars and exclude sales tax, which is calculated at checkout where required. Prices and promotions may change at any time without notice, and are not applied to earlier orders." },
          { title: "Order acceptance.", body: "Your order is an offer to buy. We may accept or decline it for any reason, including stock availability, suspected fraud or a pricing error. Our acceptance happens when we ship the order; until then we may cancel it and refund any payment in full." },
          { title: "Payment.", body: "Payment is processed by Stripe. By placing an order you confirm you are authorised to use the payment method provided. We never store your full card number." },
          { title: "Shipping, exchanges and returns.", body: "Delivery times, shipping costs, exchanges and refunds are governed by our Shipping, Exchanges & Returns policy, which forms part of these Terms." },
          { title: "Promotions.", body: "Discount codes are limited to one per order, cannot be combined unless stated, have no cash value and may be withdrawn at any time. If a promotional item is returned, the related discount is adjusted in the refund." },
          { title: "Product information.", body: "We do our best to show colours and details accurately, but screens vary. Measurements in our size guide are approximate. Products may differ slightly from their photographs." },
        ],
      },
      {
        heading: "4. Gift cards",
        summary: "When we launch gift cards, they will carry these rules.",
        body: [
          "Mireya gift cards and e-gift cards are redeemable only on mireya.com, have no expiry date and no fees, cannot be redeemed for cash except where required by law, and are not reloadable or refundable. Treat a gift card like cash: we are not responsible for lost or stolen cards.",
        ],
      },
      {
        heading: "5. Accounts and your information",
        summary: "You may check out as a guest. If accounts are offered, keep your password safe and your details accurate.",
        body: [
          "If you create an account, you are responsible for keeping your login details confidential and for all activity under your account. Tell us immediately at " + EMAIL + " if you suspect unauthorised use. You agree to provide accurate, current information and to keep it updated.",
        ],
      },
      {
        heading: "6. Reviews, photos and other submissions",
        summary: "Anything you send us (a review, a photo, a message) can be used by Mireya. Keep it honest and your own.",
        items: [
          { title: "Licence.", body: "By submitting a review, comment, photo, video or other material (“Submission”) to the Service or tagging us on social media, you grant Mireya a worldwide, royalty-free, perpetual, non-exclusive licence to use, reproduce, edit, display and distribute that Submission in connection with our business, in any media, with or without attribution." },
          { title: "Your promises.", body: "You confirm that each Submission is your own original work, that you have the rights to grant this licence, that it is truthful, and that it does not infringe anyone’s rights or contain unlawful, hateful, obscene, threatening or misleading content, or spam." },
          { title: "Moderation.", body: "We may edit, refuse or remove any Submission at our discretion and are not obliged to publish any Submission." },
        ],
      },
      {
        heading: "7. Copyright complaints (DMCA)",
        summary: "If you believe something on our site infringes your copyright, tell us and we will act on it.",
        body: [
          "If you believe Content on the Service infringes your copyright, send a notice to our designated agent at " + EMAIL + " with: your contact details; a description of the copyrighted work; the location (URL) of the allegedly infringing material; a statement that you believe in good faith the use is not authorised; a statement, under penalty of perjury, that the information in your notice is accurate and that you are the copyright owner or authorised to act for them; and your physical or electronic signature. We will respond in accordance with the Digital Millennium Copyright Act.",
        ],
      },
      {
        heading: "8. Questions",
        body: [`If you have any questions about these Terms or the Service, email us at ${EMAIL}. We reply within one business day.`],
      },
      {
        heading: "9. Third-party links and services",
        summary: "We link to other sites (for example Stripe, Instagram) but we don’t control them.",
        body: [
          "The Service may contain links to, or embed content from, third-party websites and services, including our payment processor and social-media platforms. We do not control those services and are not responsible for their content, policies or practices. Your dealings with them are solely between you and them.",
        ],
      },
      {
        heading: "10. Text messages",
        summary: "If you opt in to texts, our Text Terms apply.",
        body: ["If you choose to receive text messages from Mireya, your participation is governed by our Text Terms, which form part of these Terms. Message and data rates may apply. Reply STOP at any time to opt out."],
      },
      {
        heading: "11. Disclaimer of warranties",
        summary: "The site is provided “as is”. We can’t promise it will always be available or error-free.",
        body: [
          "TO THE FULLEST EXTENT PERMITTED BY LAW, THE SERVICE AND ALL CONTENT ARE PROVIDED “AS IS” AND “AS AVAILABLE” WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, SECURE OR FREE OF ERRORS. THIS DOES NOT AFFECT ANY WARRANTY THAT CANNOT BE EXCLUDED BY LAW, INCLUDING YOUR STATUTORY RIGHTS REGARDING PRODUCTS YOU PURCHASE.",
        ],
      },
      {
        heading: "12. Dispute resolution: arbitration and class-action waiver",
        summary: "We’ll try to sort problems out directly first. If we can’t, disputes go to individual arbitration or small-claims court, not a class action.",
        items: [
          { title: "Talk to us first.", body: `Before starting any formal proceeding, email ${EMAIL} with a description of the problem. We will try to resolve it informally within 30 days.` },
          { title: "Arbitration.", body: "If we cannot resolve it, you and Mireya agree that any dispute arising out of these Terms or the Service will be resolved by binding individual arbitration administered by the American Arbitration Association under its Consumer Arbitration Rules, rather than in court, except that either party may bring an individual claim in small-claims court. The Federal Arbitration Act governs this agreement. The arbitrator may award the same relief a court could award to you individually." },
          { title: "Class-action and jury waiver.", body: "YOU AND MIREYA EACH WAIVE THE RIGHT TO A JURY TRIAL AND THE RIGHT TO BRING OR PARTICIPATE IN A CLASS, COLLECTIVE OR REPRESENTATIVE ACTION. Claims may be brought only in an individual capacity." },
          { title: "Opt-out.", body: `You may opt out of this arbitration agreement by emailing ${EMAIL} within 30 days of first accepting these Terms, stating your name and that you wish to opt out. Opting out does not affect any other part of these Terms.` },
          { title: "Severability.", body: "If the class-action waiver is found unenforceable for a particular claim, that claim must be brought in court, and the rest of this section still applies to all other claims." },
        ],
      },
      {
        heading: "13. Limitation of liability",
        summary: "Our responsibility is limited to what you paid for the order in question.",
        body: [
          "TO THE FULLEST EXTENT PERMITTED BY LAW, MIREYA AND ITS OWNERS, EMPLOYEES AND SUPPLIERS WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, OR FOR LOST PROFITS OR DATA, ARISING OUT OF OR RELATED TO THE SERVICE OR THESE TERMS. OUR TOTAL LIABILITY FOR ANY CLAIM RELATING TO AN ORDER IS LIMITED TO THE AMOUNT YOU PAID FOR THAT ORDER, AND FOR ANY OTHER CLAIM TO ONE HUNDRED US DOLLARS ($100). SOME STATES DO NOT ALLOW THESE LIMITATIONS, SO THEY MAY NOT APPLY TO YOU.",
        ],
      },
      {
        heading: "14. Indemnity",
        body: [
          "You agree to indemnify and hold harmless Mireya and its owners, employees and partners from any claim, loss or expense (including reasonable legal fees) arising from your breach of these Terms, your Submissions, or your misuse of the Service.",
        ],
      },
      {
        heading: "15. Changes to these Terms",
        summary: "We may update these Terms. The date at the top tells you when.",
        body: [
          "We may revise these Terms from time to time. The updated version takes effect when posted, with the “Last updated” date changed. For material changes we will give notice on the Service or by email where we have your address. Your continued use after a change means you accept the revised Terms. Orders are governed by the Terms in force when the order was placed.",
        ],
      },
      {
        heading: "16. General provisions",
        items: [
          { title: "Governing law.", body: `These Terms are governed by the laws of the State of ${STATE} and the United States, without regard to conflict-of-law rules, except that the arbitration agreement is governed by the Federal Arbitration Act.` },
          { title: "Entire agreement.", body: "These Terms, together with the Privacy Policy, the Shipping, Exchanges & Returns policy and the Text Terms, are the entire agreement between you and Mireya about the Service." },
          { title: "Severability and waiver.", body: "If any part of these Terms is held invalid, the rest remains in effect. Our failure to enforce any provision is not a waiver of it." },
          { title: "Assignment.", body: "You may not transfer your rights under these Terms. We may assign them to a successor of our business." },
          { title: "Contact.", body: `${CO}, [business address]. Email ${EMAIL}.` },
        ],
      },
    ],
  },

  privacy: {
    title: "Privacy Policy",
    updated: "October 23, 2026",
    intro: ["This policy explains what information Mireya collects when you use our site, why we collect it, and the choices you have."],
    sections: [
      {
        heading: "1. Information we collect",
        summary: "What you give us when you order or sign up, plus some automatic data from your browser.",
        items: [
          { title: "Order details.", body: "Name, email, shipping and billing address, phone number and the items you buy. Card details are collected and stored by Stripe, our payment processor; we never see your full card number." },
          { title: "Account and sign-ups.", body: "Your email address if you join our list or opt in to texts, and any details you give when you contact us or send feedback." },
          { title: "Automatic data.", body: "Device and browser type, IP address, pages viewed and how you got to our site, collected through cookies and similar technologies, including analytics and advertising pixels (for example Meta Pixel and Google Analytics)." },
          { title: "Submissions.", body: "Reviews, photos or messages you choose to send us." },
        ],
      },
      {
        heading: "2. How we use it",
        summary: "To run the store, ship your order, help you, and (if you opt in) tell you about new drops.",
        body: [
          "We use your information to process and deliver orders; send order confirmations, shipping updates and receipts; answer questions and handle exchanges; prevent fraud; improve the site and our products; and, if you have opted in, send marketing emails or texts that you can stop at any time.",
        ],
      },
      {
        heading: "3. Who we share it with",
        summary: "Only the companies that help us run the store. We never sell your data.",
        body: [
          "We share information only with service providers who need it to do their job for us: Stripe (payments), our hosting and database providers, shipping carriers, our email and SMS providers, and analytics and advertising platforms. They may use it only to provide those services. We may also disclose information when the law requires it, to protect our rights, or as part of a sale of our business.",
          "We do not sell your personal information, and we do not share it with third parties for their own marketing.",
        ],
      },
      {
        heading: "4. Cookies and advertising",
        summary: "Cookies keep your bag and help us measure ads. You can control them in your browser.",
        body: [
          "Cookies remember your shopping bag and favorites, keep you signed in, and let us and our advertising partners measure whether our ads work. You can block or delete cookies in your browser settings; the bag and favorites may not work without them. To opt out of interest-based ads, visit optout.aboutads.info or adjust your settings on the relevant platform.",
        ],
      },
      {
        heading: "5. Your choices and rights",
        summary: "You can see, fix or delete your data, and unsubscribe at any time.",
        body: [
          `Email ${EMAIL} to access, correct or delete your personal information, or to ask what we hold about you. Unsubscribe from marketing emails using the link in any email, and from texts by replying STOP.`,
          "If you live in California, you have the rights under the CCPA/CPRA to know, delete and correct your personal information and to opt out of its sale or sharing. We do not sell or share personal information as defined by that law, and we do not discriminate against you for exercising your rights. Residents of other states with privacy laws (such as Virginia, Colorado, Connecticut and Utah) have similar rights. You may use an authorised agent to make a request; we will verify your identity before acting.",
        ],
      },
      {
        heading: "6. Data retention and security",
        body: [
          "We keep order records for as long as needed for tax, accounting and legal purposes (generally seven years), and marketing data until you unsubscribe. We use industry-standard safeguards, including encryption in transit and access controls, but no method of transmission or storage is completely secure.",
        ],
      },
      {
        heading: "7. Children",
        body: ["Our site is for adults. We do not knowingly collect personal information from anyone under 18. If you believe a child has given us information, contact us and we will delete it."],
      },
      {
        heading: "8. International visitors",
        body: ["We ship to the United States and our servers are located in the United States. If you visit from elsewhere, your information will be processed in the US."],
      },
      {
        heading: "9. Changes and contact",
        body: [
          "We may update this policy; the date at the top shows when. For material changes we will notify you on the site or by email.",
          `Questions: ${CO}, [business address]. Email ${EMAIL}.`,
        ],
      },
    ],
  },

  "text-terms": {
    title: "Text Terms",
    updated: "October 23, 2026",
    intro: ["These terms apply when you sign up to receive text messages from Mireya."],
    sections: [
      {
        heading: "1. The program",
        summary: "Texts about new drops, sales and your orders. Only if you opt in.",
        body: [
          "By entering your phone number and agreeing to receive texts, or by texting a keyword to our number, you consent to receive recurring automated marketing and transactional text messages (including SMS and MMS) from Mireya at that number. Consent is not a condition of purchase. Message frequency varies.",
        ],
      },
      {
        heading: "2. Cost",
        body: ["Message and data rates may apply according to your mobile plan. Mireya does not charge for texts. Carriers are not liable for delayed or undelivered messages."],
      },
      {
        heading: "3. How to stop or get help",
        summary: "Reply STOP to leave, HELP for help.",
        body: [
          `Reply STOP to any message to unsubscribe; you will receive one confirmation text and then no further marketing messages. Reply HELP for help, or email ${EMAIL}. Transactional messages about an order you placed may still be sent.`,
        ],
      },
      {
        heading: "4. Your number",
        body: ["You confirm you are the account holder or have the holder’s permission, and you agree to tell us if you change or give up the number. We may use your number only as described in our Privacy Policy."],
      },
      {
        heading: "5. Disputes",
        body: ["The dispute-resolution section of our Terms of Use, including the arbitration agreement and class-action waiver, applies to this program."],
      },
    ],
  },

  "do-not-sell": {
    title: "Do Not Sell or Share My Personal Information",
    updated: "October 23, 2026",
    intro: ["Information for California residents and residents of other US states with privacy laws."],
    sections: [
      {
        heading: "1. We don’t sell your data",
        summary: "Mireya does not sell personal information, and does not share it for cross-context behavioural advertising.",
        body: [
          "We do not sell your personal information for money, and we do not share it with third parties for their own advertising. We use advertising cookies and pixels only to measure our own campaigns; you can disable these in your browser or through the platforms’ own settings.",
        ],
      },
      {
        heading: "2. Opt out of cookies",
        body: [
          "To limit advertising cookies, use your browser’s settings to block third-party cookies, turn on the Global Privacy Control signal (which we honour), or visit optout.aboutads.info. To stop the Meta Pixel, adjust your ad preferences inside your Facebook or Instagram account.",
        ],
      },
      {
        heading: "3. Make a request",
        summary: "Email us to exercise any privacy right.",
        body: [
          `Email ${EMAIL} with the subject “Privacy request” to access, delete or correct your information, or to opt out of any future sale or sharing. We will confirm receipt within 10 business days and respond within 45 days. We will never treat you differently for making a request.`,
        ],
      },
    ],
  },
};
