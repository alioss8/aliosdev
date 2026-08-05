"use client";

import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import type { Project } from "@/data/projects";
import { useScore } from "@/components/providers/ScoreProvider";

export function ProjectCard({ project }: { project: Project }) {
  const { unlock } = useScore();
  const onProjectClick = () => unlock("project-click");

  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-black/10 p-6 dark:border-white/15">
      <h3 className="text-lg font-semibold tracking-tight">
        {project.title}
      </h3>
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
      </div>
    </article>
  );
}
