# Mireya — online store

A custom-coded lingerie storefront for US customers. Built with Next.js, Tailwind, Supabase (database + photo storage), Stripe Checkout (payments), and Resend (order emails). Deploys to Vercel.

## What's inside

| Page | What it does |
|---|---|
| `/` | Home: hero, categories, featured products, email list |
| `/shop` and `/shop?c=bras` | All products, filterable by category |
| `/product/[slug]` | Product page with size picker, stock, "Add to bag" |
| `/cart` | Bag with quantities, free-shipping meter, "Check out" button |
| Stripe Checkout | Hosted payment page (cards, Apple Pay, Google Pay, promo codes, US-only shipping) |
| `/checkout/success` | Thank-you page |
| `/size-guide` | Size charts |
| `/policies/shipping-returns`, `/policies/privacy`, `/policies/terms` | Store policies (edit in `lib/policies.ts`) |
| `/admin` | Password-protected admin: orders (mark shipped + email tracking), products, stock, photos |

How an order works: the customer pays on Stripe → Stripe calls `/api/webhooks/stripe` → the order is saved in Supabase, stock is reduced, and confirmation emails go to the customer and to you.

---

## Setup: step by step

You need free accounts at **github.com**, **vercel.com**, **supabase.com**, **resend.com**, plus your Stripe account and domain.

### 1. Put the code on GitHub
1. Create a new **private** repository on GitHub called `mireya`.
2. Upload this folder (drag and drop in GitHub's web UI, or `git push` if you use git). Do not upload `node_modules` or any `.env` file.

### 2. Create the database (Supabase)
1. Create a new project at supabase.com (choose a US region, e.g. East US).
2. Go to **SQL Editor → New query**, paste the whole contents of `supabase/schema.sql`, and click **Run**. This creates the tables, security rules, an image bucket, and 8 sample products.
3. Go to **Project Settings → API** and copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` `public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` `secret` key → `SUPABASE_SERVICE_ROLE_KEY` (keep this one private)

### 3. Stripe
1. In Stripe Dashboard → **Developers → API keys**, copy the **Secret key** (`sk_test_...` for testing) → `STRIPE_SECRET_KEY`.
2. The webhook is set up in step 5, after the site has a URL.
3. Optional: enable **Stripe Tax** (Settings → Tax) so US sales tax is calculated automatically, then set `STRIPE_AUTOMATIC_TAX=true`.
4. Since this Stripe account also sells other products, go to **Settings → Business → Public details / Business details**, add the Mireya website URL and describe the products as lingerie and sleepwear. This avoids a surprise review later.

### 4. Emails (Resend)
1. Create an account at resend.com, add your domain and the DNS records it gives you (so emails come from `orders@yourdomain.com` and land in inboxes).
2. Create an API key → `RESEND_API_KEY`.
3. Set `EMAIL_FROM` to `Mireya <orders@yourdomain.com>` and `EMAIL_NOTIFY` to your own email.

### 5. Deploy (Vercel)
1. At vercel.com click **Add New → Project**, import the `mireya` GitHub repo. Framework is detected as Next.js automatically.
2. Before clicking Deploy, open **Environment Variables** and add every variable from `.env.example` with your real values. Use your final domain for `NEXT_PUBLIC_SITE_URL` (e.g. `https://mireya.com`). Set a long `ADMIN_PASSWORD`.
3. Click **Deploy**. You'll get a URL like `mireya.vercel.app`.
4. **Connect your domain:** Vercel → Project → Settings → Domains → add `mireya.com`. Vercel shows you an A record and a CNAME to add at your domain registrar. SSL is automatic.
5. **Add the Stripe webhook:** Stripe → Developers → Webhooks → **Add endpoint**
   - URL: `https://yourdomain.com/api/webhooks/stripe`
   - Event: `checkout.session.completed`
   - Copy the **Signing secret** (`whsec_...`) → add it in Vercel as `STRIPE_WEBHOOK_SECRET`, then **Redeploy** (Vercel → Deployments → ⋯ → Redeploy) so the new variable is picked up.

### 6. Test an order
1. Open your site, add a product to the bag, check out.
2. Use Stripe's test card `4242 4242 4242 4242`, any future expiry, any CVC, any US zip.
3. You should land on the thank-you page, get a confirmation email, and see the order at `/admin/orders`. Stock for that size goes down by one.
4. If the order doesn't appear in admin, check Stripe → Developers → Webhooks → your endpoint → recent deliveries for the error.

### 7. Go live
1. In Stripe, switch to **Live mode**, copy the live secret key, and create the webhook endpoint again in live mode (test and live webhooks are separate). Update both variables in Vercel and redeploy.
2. Place one real order with your own card for a cheap item, then refund it in Stripe.
3. Delete the sample products in `/admin/products` and add your real ones.

---

## Day-to-day

**Adding products:** `/admin/products`. Fill the form; sizes become one variant each with the starting stock you set.

**Product photos:** Supabase → Storage → `products` bucket → Upload. Click the file → **Get URL** → paste into the product's image field (one URL per line; the first is the main photo, the second shows on hover). Recommended: 1200×1500 px JPG, under 400 KB each.

**Orders:** `/admin/orders`. New orders are under "To ship". Enter the tracking number and click **Mark shipped and email customer**.

**Discount codes:** create them in Stripe → Products → Coupons → Promotion codes. The checkout page has a promo code field.

**Shipping price:** `SHIPPING_STANDARD_CENTS` and `FREE_SHIPPING_THRESHOLD_CENTS` in Vercel env variables. The banner text in `components/Header.tsx` and cart page should match.

**Policies and copy:** `lib/policies.ts` (replace the `[bracketed]` placeholders), `app/page.tsx` (hero text), `app/size-guide/page.tsx`.

**Hero photo:** replace the placeholder block in `app/page.tsx` with an `<Image>` of your campaign shot placed in `public/`.

**Meta Pixel / GA4:** add the script snippets to `app/layout.tsx` inside `<body>`. For Stripe-hosted checkout, send the Purchase event from `app/checkout/success/page.tsx` or use Stripe's own Meta integration.

---

## Run on your own computer (optional)

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
```

To test the webhook locally, install the Stripe CLI and run `stripe listen --forward-to localhost:3000/api/webhooks/stripe`; it prints a `whsec_` secret to put in `.env.local`.

## Monthly cost at launch

Vercel Hobby (free; move to Pro ~$20/mo once you run ads, since Hobby is non-commercial), Supabase free tier, Resend free tier (3,000 emails/mo), Stripe 2.9% + 30¢ per order, domain ~$12/yr.
