import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { SkillsGrid } from "@/components/sections/SkillsGrid";

const placeholderSections = [
  {
    id: "projects",
    title: "Projeler",
    note: "M3'te doldurulacak.",
  },
  {
    id: "contact",
    title: "İletişim",
    note: "M6'da doldurulacak.",
  },
];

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

      {placeholderSections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">
            {section.title}
          </h2>
          <p className="mt-2 text-foreground/60">{section.note}</p>
        </section>
      ))}
    </div>
  );
}
