import PostCard from "@/components/PostCard";
import { journal, posts } from "@/lib/journal";

export const metadata = { title: journal.title, description: journal.intro };

export default function JournalPage() {
  return (
    <div className="container-site pb-16 pt-12 lg:pb-24 lg:pt-20">
      <h1 className="text-center font-heading text-[42px] font-semibold leading-none tracking-heading text-rose sm:text-[64px]">{journal.title}</h1>
      <p className="mx-auto mt-5 max-w-3xl text-center font-detail text-[16px] font-medium leading-relaxed text-ink/80 sm:text-[17px]">{journal.intro}</p>

      <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
        {posts.map((p, i) => (
          <PostCard key={p.slug} post={p} priority={i < 3} />
        ))}
      </div>
    </div>
  );
}
