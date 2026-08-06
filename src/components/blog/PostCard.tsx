import Link from "next/link";
import type { PostMeta } from "@/lib/blog";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="focus-visible:ring-foreground/40 flex flex-col gap-2 rounded-2xl border border-black/10 p-6 transition-colors hover:bg-black/2 focus-visible:ring-2 focus-visible:outline-none dark:border-white/15 dark:hover:bg-white/3"
    >
      <div className="flex items-center gap-2 text-sm text-foreground/50">
        <time>{formatDate(post.date)}</time>
        <span aria-hidden="true">·</span>
        <span>{post.readingTime} dk okuma</span>
      </div>
      <h3 className="text-lg font-semibold tracking-tight">{post.title}</h3>
      <p className="text-sm text-foreground/70">{post.summary}</p>
      <div className="mt-1 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-black/5 px-2.5 py-1 text-xs text-foreground/70 dark:bg-white/10"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
