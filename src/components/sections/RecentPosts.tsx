import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { PostCard } from "@/components/blog/PostCard";

export function RecentPosts() {
  const posts = getAllPosts().slice(0, 2);
  if (posts.length === 0) return null;

  return (
    <section id="blog" className="scroll-mt-20">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">Son Yazılar</h2>
        <Link
          href="/blog"
          className="focus-visible:ring-foreground/40 rounded-sm text-sm font-medium text-foreground/60 hover:text-foreground focus-visible:ring-2 focus-visible:outline-none"
        >
          Tümünü incele →
        </Link>
      </div>
      <div className="mt-4 flex flex-col gap-4">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
