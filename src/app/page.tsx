import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { SkillsGrid } from "@/components/sections/SkillsGrid";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";

export default function Home() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-24 px-6 py-24">
      <Hero />

      <About />

      <section id="skills" className="scroll-mt-20">
        <h2 className="text-2xl font-semibold tracking-tight">Yetenekler</h2>
        <div className="mt-4">
          <SkillsGrid />
        </div>
      </section>

      <section id="projects" className="scroll-mt-20">
        <h2 className="text-2xl font-semibold tracking-tight">Projeler</h2>
        <div className="mt-4">
          <ProjectsGrid />
        </div>
      </section>

      <section id="contact" className="scroll-mt-20">
        <h2 className="text-2xl font-semibold tracking-tight">İletişim</h2>
        <p className="mt-2 text-foreground/60">M6&apos;da doldurulacak.</p>
      </section>
    </div>
  );
}
