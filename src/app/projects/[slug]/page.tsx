import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, ArrowLeft, BookOpen } from "lucide-react";
import { projects } from "@/data/projects";
import { GithubIcon } from "@/components/icons/BrandIcons";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  const ogImage = `/api/og/project/${project.slug}`;

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [ogImage],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-24">
      <Link
        href="/projects"
        className="focus-visible:ring-foreground/40 flex w-fit items-center gap-1.5 rounded-sm text-sm text-foreground/60 hover:text-foreground focus-visible:ring-2 focus-visible:outline-none"
      >
        <ArrowLeft size={16} />
        Tüm projeler
      </Link>

      <div className="relative aspect-1200/630 w-full overflow-hidden rounded-2xl">
        <Image
          src={`/api/og/project/${project.slug}`}
          alt={project.title}
          fill
          className="object-cover"
          priority
        />
      </div>

      <div>
        <h1 className="text-3xl font-semibold tracking-tight">
          {project.title}
        </h1>
        <p className="mt-3 max-w-xl text-foreground/70">
          {project.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-black/5 px-2.5 py-1 text-xs text-foreground/70 dark:bg-white/10"
          >
            {tag}
          </span>
        ))}
      </div>

      <ul className="list-disc space-y-2 pl-5 text-foreground/80">
        {project.highlights.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      <div className="flex items-center gap-5 text-sm font-medium">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-visible:ring-foreground/40 flex items-center gap-1.5 rounded-sm hover:text-foreground/70 focus-visible:ring-2 focus-visible:outline-none"
          >
            <ExternalLink size={16} />
            Canlı Site
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-visible:ring-foreground/40 flex items-center gap-1.5 rounded-sm hover:text-foreground/70 focus-visible:ring-2 focus-visible:outline-none"
          >
            <GithubIcon className="h-4 w-4" />
            Kod
          </a>
        )}
        {project.blogSlug && (
          <Link
            href={`/blog/${project.blogSlug}`}
            className="focus-visible:ring-foreground/40 flex items-center gap-1.5 rounded-sm hover:text-foreground/70 focus-visible:ring-2 focus-visible:outline-none"
          >
            <BookOpen size={16} />
            Blog yazısı
          </Link>
        )}
      </div>
    </article>
  );
}
