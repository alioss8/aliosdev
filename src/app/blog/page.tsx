import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { PostCard } from "@/components/blog/PostCard";
import { AchievementOnMount } from "@/components/gamification/AchievementOnMount";

export const metadata: Metadata = {
  title: "Blog",
  description: "Frontend geliştirme üzerine yazılar.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-24">
      <AchievementOnMount id="blog-visit" />
      <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
