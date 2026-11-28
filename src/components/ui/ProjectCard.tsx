"use client";

import Image from "next/image";
import Link from "next/link";
import { BookOpen, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import type { Project } from "@/data/projects";
import { useScore } from "@/components/providers/ScoreProvider";

export function ProjectCard({ project }: { project: Project }) {
  const { unlock } = useScore();
  const onProjectClick = () => unlock("project-click");

  return (
    <article className="flex flex-col gap-3 overflow-hidden rounded-2xl border border-black/10 dark:border-white/15">
      <Link
        href={`/projects/${project.slug}`}
        onClick={onProjectClick}
        className="focus-visible:ring-foreground/40 relative block aspect-1200/630 w-full focus-visible:ring-2 focus-visible:outline-none focus-visible:-outline-offset-2"
      >
        <Image
          src={`/api/og/project/${project.slug}`}
          alt={project.title}
          fill
          className="object-cover"
        />
      </Link>
      <div className="flex flex-col gap-3 p-6 pt-3">
        <Link
          href={`/projects/${project.slug}`}
          onClick={onProjectClick}
          className="focus-visible:ring-foreground/40 w-fit rounded-sm text-lg font-semibold tracking-tight hover:text-foreground/80 focus-visible:ring-2 focus-visible:outline-none"
        >
          {project.title}
        </Link>
        <p className="text-sm text-foreground/70">{project.description}</p>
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
        <div className="mt-1 flex items-center gap-4 text-sm font-medium">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onProjectClick}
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
              onClick={onProjectClick}
              className="focus-visible:ring-foreground/40 flex items-center gap-1.5 rounded-sm hover:text-foreground/70 focus-visible:ring-2 focus-visible:outline-none"
            >
              <GithubIcon className="h-4 w-4" />
              Kod
            </a>
          )}
          {project.blogSlug && (
            <Link
              href={`/blog/${project.blogSlug}`}
              onClick={onProjectClick}
              className="focus-visible:ring-foreground/40 flex items-center gap-1.5 rounded-sm hover:text-foreground/70 focus-visible:ring-2 focus-visible:outline-none"
            >
              <BookOpen size={16} />
              Blog yazısı
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
