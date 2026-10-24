import Link from "next/link";
import ImageSlot from "@/components/ImageSlot";
import { aboutHero, aboutHeadline, pillars, moreTitle, more, closing } from "@/lib/about";
import { getSiteImages, img } from "@/lib/site-images";

export const metadata = { title: "Our story" };

export default async function AboutPage() {
  const S = await getSiteImages();
  return (
    <div className="pb-16 lg:pb-24">
      {/* Full-width campaign image */}
      <div className="container-site pt-4 lg:pt-6">
        <ImageSlot
          src={img(S, "about.hero.mobile", aboutHero.mobileImage) ?? img(S, "about.hero", aboutHero.image)}
          alt={aboutHero.alt}
          priority
          sizes="100vw"
          className="aspect-[4/5] rounded-lg sm:hidden"
        />
        <ImageSlot
          src={img(S, "about.hero", aboutHero.image)}
          alt={aboutHero.alt}
          priority
          sizes="100vw"
          className="hidden aspect-[16/9] rounded-2xl sm:block lg:aspect-[21/9]"
        />
      </div>

      {/* Headline */}
      <div className="container-site mt-10 text-center lg:mt-14">
        <h1 className="mx-auto max-w-5xl font-heading text-[34px] font-semibold leading-[1.05] tracking-heading text-rose sm:text-[52px]">
          {aboutHeadline.text}
          <span className="mt-1 block font-script text-[26px] font-normal leading-[1.6] sm:mt-3 sm:text-[52px]">{aboutHeadline.script}</span>
        </h1>
      </div>

      {/* Three pillars */}
      <div className="container-site mt-10 grid gap-8 sm:grid-cols-3 sm:gap-4 lg:mt-14 lg:gap-6">
        {pillars.map((p, i) => (
          <div key={p.title}>
            <ImageSlot src={img(S, `about.pillar.${i + 1}`, p.image)} alt={p.title} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[4/5] rounded-lg sm:rounded-2xl" />
            <h2 className="mt-5 font-heading text-[26px] font-semibold leading-tight tracking-heading text-rose sm:text-[30px]">{p.title}</h2>
            <p className="mt-2 max-w-md font-detail text-[16px] font-medium leading-relaxed text-ink/80">{p.body}</p>
          </div>
        ))}
      </div>

      {/* More from Mireya */}
      <section className="container-site mt-16 lg:mt-24">
        <h2 className="section-title text-center">{moreTitle}</h2>
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 lg:mt-10 lg:grid-cols-4 lg:gap-x-5">
          {more.map((m, i) => (
            <Link key={m.title} href={m.href} className="group block overflow-hidden rounded-lg bg-petal sm:rounded-2xl">
              <ImageSlot src={img(S, `about.more.${i + 1}`, m.image)} alt={m.title} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[4/5]" />
              <div className="px-3 py-3 sm:px-5 sm:py-5">
                <p className="font-heading text-[18px] font-semibold leading-tight tracking-heading text-rose sm:text-[24px]">{m.title}</p>
                <p className="mt-1 hidden font-detail text-[14px] font-medium text-ink/70 sm:block">{m.body}</p>
                <p className="mt-2 font-detail text-[13px] font-semibold text-ink underline-offset-2 group-hover:underline sm:mt-3 sm:text-[14px]">{m.cta}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Closing line */}
      <div className="container-site mt-16 text-center lg:mt-24">
        <p className="font-heading text-[32px] font-semibold leading-tight tracking-heading text-rose sm:text-[48px]">
          {closing.text}{" "}
          <span className="font-script text-[28px] font-normal sm:text-[50px]">{closing.script}</span>
        </p>
        <Link href={closing.href} className="btn-primary mt-8 inline-block rounded-md px-9 py-4 font-detail text-[17px] font-normal uppercase tracking-[0.06em]">
          {closing.cta}
        </Link>
      </div>
    </div>
  );
}
