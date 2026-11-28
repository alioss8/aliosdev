import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllSlugs, getPostBySlug } from "@/lib/blog";
import { mdxComponents } from "@/components/blog/MDXComponents";
import { AchievementOnMount } from "@/components/gamification/AchievementOnMount";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteName, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  try {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    const ogImage = `/api/og/blog/${post.slug}`;
    return {
      title: post.title,
      description: post.summary,
      openGraph: {
        title: post.title,
        description: post.summary,
        images: [ogImage],
      },
      twitter: {
        card: "summary_large_image",
        title: post.title,
        description: post.summary,
        images: [ogImage],
      },
    };
  } catch {
    return {};
  }
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let post;
  try {
    post = getPostBySlug(slug);
  } catch {
    notFound();
  }

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    url: `${siteUrl}/blog/${post.slug}`,
    author: { "@type": "Person", name: siteName },
  };

  // break-words: uzun başlık kelimeleri (ör. useSyncExternalStore) ve uzun
  // inline kod/URL'ler dar ekranda satıra sığmayınca sayfayı yatay
  // kaydırıyordu; artık gerekirse kelimenin ortasından kırılıyorlar.
  // Kod blokları (pre) etkilenmez, onlar kendi içlerinde yatay kayar.
  return (
    <article className="mx-auto max-w-3xl px-6 py-24 break-words">
      <JsonLd data={blogPostingJsonLd} />
      <AchievementOnMount id="blog-post" />
      <div className="flex items-center gap-2 text-sm text-foreground/50">
        <time>{formatDate(post.date)}</time>
        <span aria-hidden="true">·</span>
        <span>{post.readingTime} dk okuma</span>
      </div>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">
        {post.title}
      </h1>
      <div className="mt-8">
        <MDXRemote source={post.content} components={mdxComponents} />
      </div>
    </article>
  );
}
