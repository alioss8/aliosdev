import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function ProjectsGrid({
  featuredOnly = false,
}: {
  featuredOnly?: boolean;
}) {
  const items = featuredOnly ? projects.filter((p) => p.featured) : projects;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {items.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
