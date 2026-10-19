import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import Waitlist from "@/components/Waitlist";
import { getProducts } from "@/lib/products";

export const revalidate = 60;

export default async function HomePage() {
  const featured = await getProducts({ featured: true, limit: 8 });
  const latest = featured.length ? featured : await getProducts({ limit: 8 });

  return (
    <>
      {/* Hero */}
      <section className="bg-petal">
        <div className="container-site grid items-end gap-10 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
          <div>
            <h1 className="font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.92] tracking-tightest">
              Lingerie
              <br />
              <em className="text-rose">made to be</em>
              <br />
              lived in.
            </h1>
            <p className="mt-8 max-w-md text-lg text-ink/75">
              Bras, bralettes and sleep sets in sizes XS to 3X. Soft enough for the whole day, pretty enough that
              you&apos;ll want to be seen in them.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn-primary py-4 px-8 text-base">
                Shop the collection
              </Link>
              <Link href="/size-guide" className="btn-outline py-4 px-8 text-base">
                Find your size
              </Link>
            </div>
          </div>

          {/* Hero art block: replace with your campaign photo (public/hero.jpg) */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-rose">
            <div className="absolute inset-0 art-placeholder opacity-90" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="font-display text-3xl italic text-wine">The first drop</p>
              <p className="text-wine/80">Ten styles, five colors. Limited run.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Category strip */}
      <section className="container-site py-14">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {[
            ["bras", "Bras"],
            ["bralettes", "Bralettes"],
            ["sets", "Sets"],
            ["bottoms", "Bottoms"],
            ["sleepwear", "Sleepwear"],
          ].map(([c, label]) => (
            <Link
              key={c}
              href={`/shop?c=${c}`}
              className="group rounded-2xl border border-ink/10 px-5 py-6 transition-colors hover:border-rose hover:bg-petal/50"
            >
              <p className="font-display text-2xl group-hover:text-rose">{label}</p>
              <p className="mt-1 text-[13px] text-ink/55">Shop</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="container-site">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-4xl tracking-tightest sm:text-5xl">New this week</h2>
          <Link href="/shop" className="text-[15px] underline underline-offset-4 hover:text-rose">
            See everything
          </Link>
        </div>
        {latest.length === 0 ? (
          <div className="mt-8 rounded-2xl bg-petal p-10 text-center">
            <p className="font-display text-2xl">No products yet.</p>
            <p className="mt-2 text-ink/70">Add your first style from the admin page and it will appear here.</p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {latest.map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 4} />
            ))}
          </div>
        )}
      </section>

      {/* Promise */}
      <section className="container-site mt-24 grid gap-8 md:grid-cols-3">
        {[
          ["Sizes XS–3X", "Every style, every size, same price. Fit notes on each product so you can shop with confidence."],
          ["30-day exchanges", "Wrong size? Swap it free within 30 days. See the full policy for hygiene rules."],
          ["Ships across the US", "Tracked delivery on every order, free when you spend $75 or more."],
        ].map(([title, body]) => (
          <div key={title} className="border-t border-ink pt-5">
            <p className="font-display text-2xl">{title}</p>
            <p className="mt-2 text-[15px] text-ink/70">{body}</p>
          </div>
        ))}
      </section>

      {/* Waitlist */}
      <section className="container-site mt-24">
        <div className="rounded-[2rem] bg-wine px-6 py-14 text-petal sm:px-12">
          <h2 className="font-display text-4xl italic tracking-tightest sm:text-5xl">Be first to the next drop.</h2>
          <p className="mt-3 max-w-lg text-petal/80">
            Early access, launch-day pricing and the occasional very good surprise. No spam, ever.
          </p>
          <div className="mt-8 max-w-xl">
            <Waitlist />
          </div>
        </div>
      </section>
    </>
  );
}
