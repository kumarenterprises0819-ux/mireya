import Link from "next/link";
import ImageSlot from "@/components/ImageSlot";
import { formatDate, type Post } from "@/lib/journal";

export default function PostCard({ post, priority = false }: { post: Post; priority?: boolean }) {
  return (
    <Link href={`/journal/${post.slug}`} className="group block">
      <ImageSlot src={post.image} alt={post.title} priority={priority} sizes="(min-width: 1024px) 33vw, 100vw" className="aspect-[3/2] rounded-lg sm:rounded-2xl" />
      <p className="mt-3 font-detail text-[13px] font-semibold uppercase tracking-wide text-ink/55">
        {post.category} · {formatDate(post.date)}
      </p>
      <h3 className="mt-1 font-heading text-[22px] font-semibold leading-tight tracking-heading text-rose group-hover:text-rose-deep sm:text-[26px]">{post.title}</h3>
    </Link>
  );
}
