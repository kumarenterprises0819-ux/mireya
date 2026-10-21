import Link from "next/link";
import ImageSlot from "@/components/ImageSlot";

export const metadata = { title: "Our story" };

export default function AboutPage() {
  return (
    <div className="container-site py-12">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <ImageSlot src={null} alt="Mireya" className="aspect-[4/5] rounded-2xl" sizes="50vw" />
        <div className="max-w-lg">
          <h1 className="font-display text-5xl italic text-rose sm:text-6xl">Our story</h1>
          <p className="mt-6 text-lg leading-relaxed text-ink/80">
            Mireya started with a simple frustration: lingerie that looked beautiful on a hanger and felt like
            a chore by lunchtime. We wanted pieces soft enough to forget you&apos;re wearing them, cut for real
            bodies in sizes XS to 3X, at prices that don&apos;t need an occasion.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink/80">
            Every style is designed in-house and made in small runs, so what you see is what&apos;s actually in
            stock, not a promise for later. Made to be felt, not just seen.
          </p>
          <Link href="/shop" className="btn-primary mt-8 py-4 px-8 text-base">
            Shop the collection
          </Link>
        </div>
      </div>
    </div>
  );
}
