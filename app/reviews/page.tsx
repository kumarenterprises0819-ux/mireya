import Link from "next/link";
import ImageSlot from "@/components/ImageSlot";
import ReviewList, { Stars } from "@/components/ReviewList";
import { reviews, reviewsPage } from "@/lib/reviews";
import { getSiteImages, img } from "@/lib/site-images";

export const metadata = { title: "Reviews", description: "What customers say about Mireya bras, lingerie and sleepwear." };

export default async function ReviewsPage() {
  const S = await getSiteImages();
  const total = reviews.length;
  const avg = total ? reviews.reduce((s, r) => s + r.rating, 0) / total : 0;
  const counts = [5, 4, 3, 2, 1].map((n) => ({ n, c: reviews.filter((r) => r.rating === n).length }));
  const max = Math.max(1, ...counts.map((c) => c.c));
  const featured = reviews.filter((r) => r.featured).slice(0, 2);

  return (
    <div className="pb-16 lg:pb-24">
      {/* Hero */}
      <div className="container-site pt-4 lg:pt-6">
        <div className="grid overflow-hidden rounded-lg bg-petal sm:rounded-2xl lg:grid-cols-2">
          <ImageSlot src={img(S, "reviews.hero", reviewsPage.hero.image)} alt="Mireya customer" priority sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/5] sm:aspect-square lg:aspect-auto lg:min-h-[560px]" />
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center lg:px-12">
            <p className="font-script text-[22px] leading-[1.8] text-rose sm:text-[30px]">{reviewsPage.hero.script}</p>
            <h1 className="mt-3 font-heading text-[36px] font-semibold leading-[1.05] tracking-heading text-rose sm:text-[56px]">{reviewsPage.hero.headline}</h1>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="container-site mt-12 lg:mt-16">
        <p className="text-center font-heading text-[24px] font-medium tracking-heading text-ink sm:text-[28px]">{reviewsPage.trustedLabel}</p>
        <div className="mt-6 grid gap-8 rounded-lg bg-petal px-6 py-10 sm:rounded-2xl lg:grid-cols-[260px_1fr] lg:gap-16 lg:px-16 lg:py-14">
          <div className="text-center">
            <p className="font-detail text-[16px] font-semibold">Overall rating</p>
            <p className="mt-1 font-heading text-[56px] font-bold leading-none tracking-heading text-rose">{avg.toFixed(2)}<span className="text-[28px] font-medium">/5</span></p>
            <Stars n={avg} size={18} className="mt-3" />
            <p className="mt-2 font-detail text-[14px] font-medium text-ink/70">Based on {total} reviews</p>
          </div>
          <div className="space-y-3 self-center">
            {counts.map(({ n, c }) => (
              <div key={n} className="grid grid-cols-[64px_1fr_48px] items-center gap-4 font-detail text-[15px] font-semibold">
                <span>{n} {n === 1 ? "star" : "stars"}</span>
                <span className="h-[3px] rounded-full bg-white">
                  <span className="block h-full rounded-full bg-rose" style={{ width: `${(c / max) * 100}%` }} />
                </span>
                <span className="text-right">({c})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured */}
      {featured.length > 0 && (
        <div className="container-site mt-12 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:gap-16">
          {featured.map((r, i) => (
            <div key={i} className="text-center">
              <Stars n={r.rating} size={16} />
              <p className="mt-2 font-heading text-[26px] font-semibold leading-tight tracking-heading text-rose">{r.title}</p>
              <p className="mx-auto mt-3 max-w-md font-detail text-[15px] font-medium leading-relaxed text-ink/85">{r.body}</p>
              <p className="mt-4 font-detail text-[14px] font-semibold">{r.name}</p>
            </div>
          ))}
        </div>
      )}

      {/* All reviews */}
      <div className="container-site mt-12 lg:mt-16">
        <ReviewList reviews={reviews} pageSize={reviewsPage.pageSize} />
      </div>

      {/* CTA */}
      <div className="container-site mt-16 lg:mt-20">
        <div className="rounded-lg bg-petal px-6 py-12 text-center sm:rounded-2xl">
          <p className="font-heading text-[28px] font-semibold tracking-heading text-rose sm:text-[36px]">{reviewsPage.cta.title}</p>
          <Link href={reviewsPage.cta.href} className="btn-primary mt-6 inline-block rounded-md px-9 py-4 font-detail text-[17px] font-normal uppercase tracking-[0.06em]">
            {reviewsPage.cta.button}
          </Link>
        </div>
      </div>
    </div>
  );
}
