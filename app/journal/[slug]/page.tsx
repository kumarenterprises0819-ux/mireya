import { notFound } from "next/navigation";
import Link from "next/link";
import ImageSlot from "@/components/ImageSlot";
import PostCard from "@/components/PostCard";
import ProductCard from "@/components/ProductCard";
import { getPost, posts, formatDate } from "@/lib/journal";
import { getProducts } from "@/lib/products";

export const revalidate = 60;

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props) {
  const post = getPost(params.slug);
  if (!post) return { title: "Not found" };
  return { title: post.title, description: post.excerpt, openGraph: { images: post.image ? [post.image] : [] } };
}

export default async function PostPage({ params }: Props) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const all = await getProducts();
  const shop = (post.products ?? []).map((s) => all.find((p) => p.slug === s)).filter(Boolean) as typeof all;
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="pb-16 lg:pb-24">
      <article className="container-site pt-8 lg:pt-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-detail text-[13px] font-semibold uppercase tracking-wide text-ink/55">
            <Link href="/journal" className="hover:text-rose">
              Journal
            </Link>{" "}
            · {post.category} · {formatDate(post.date)}
          </p>
          <h1 className="mt-3 font-heading text-[34px] font-semibold leading-[1.05] tracking-heading text-rose sm:text-[52px]">{post.title}</h1>
          <p className="mt-4 font-heading text-[20px] font-light italic leading-snug tracking-heading text-ink/80 sm:text-[24px]">{post.excerpt}</p>
        </div>

        <ImageSlot src={post.image} alt={post.title} priority sizes="100vw" className="mt-8 aspect-[3/2] rounded-lg sm:rounded-2xl lg:mt-10 lg:aspect-[21/9]" />

        <div className="mx-auto mt-8 max-w-2xl font-detail text-[17px] font-medium leading-relaxed text-ink/85 lg:mt-12">
          {post.body.map((para, i) =>
            para.startsWith("## ") ? (
              <h2 key={i} className="mt-8 font-heading text-[26px] font-semibold leading-tight tracking-heading text-rose sm:text-[30px]">
                {para.slice(3)}
              </h2>
            ) : para.startsWith("img:") ? (
              <ImageSlot key={i} src={para.slice(4)} alt="" sizes="(min-width: 1024px) 672px, 100vw" className="mt-6 aspect-[3/2] rounded-lg" />
            ) : (
              <p key={i} className="mt-4">
                {para}
              </p>
            )
          )}
        </div>
      </article>

      {shop.length > 0 && (
        <section className="container-site mt-16 lg:mt-20">
          <h2 className="section-title text-center">Shop the story</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4 lg:gap-x-4">
            {shop.map((p) => (
              <ProductCard key={p.id} product={p} colors={all.filter((x) => x.name === p.name && x.category === p.category)} />
            ))}
          </div>
        </section>
      )}

      {more.length > 0 && (
        <section className="container-site mt-16 lg:mt-20">
          <h2 className="section-title text-center">More from the journal</h2>
          <div className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
