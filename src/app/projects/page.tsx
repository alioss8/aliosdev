import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";

export const metadata: Metadata = {
  title: "Projeler",
  description: "Ali Osman Ilık'ın geliştirdiği projeler.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">Projeler</h1>
      <ProjectsGrid />
    </div>
  );
}
