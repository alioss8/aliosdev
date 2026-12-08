import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { SkillsGrid } from "@/components/sections/SkillsGrid";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { ContactSection } from "@/components/sections/ContactSection";
import { RecentPosts } from "@/components/sections/RecentPosts";
import { ViewTrigger } from "@/components/gamification/ViewTrigger";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteName, siteUrl } from "@/lib/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteName,
  jobTitle: "Software Engineer – AI Applications",
  url: siteUrl,
  email: "mailto:aliosmanilik8@gmail.com",
  knowsAbout: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
  sameAs: [
    "https://github.com/alioss8",
    "https://www.linkedin.com/in/aliosmanilik8",
  ],
};

export default function Home() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-24 px-6 py-24">
      <JsonLd data={personJsonLd} />
      <Hero />

      <ViewTrigger achievementId="about">
        <About />
      </ViewTrigger>

      <ViewTrigger achievementId="skills">
        <section id="skills" className="scroll-mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">
            Yetenekler
          </h2>
          <div className="mt-4">
            <SkillsGrid />
          </div>
        </section>
      </ViewTrigger>

      <section id="projects" className="scroll-mt-20">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight">Projeler</h2>
          <Link
            href="/projects"
            className="focus-visible:ring-foreground/40 rounded-sm text-sm font-medium text-foreground/60 hover:text-foreground focus-visible:ring-2 focus-visible:outline-none"
          >
            Tümünü incele →
          </Link>
        </div>
        <div className="mt-4">
          <ProjectsGrid featuredOnly />
        </div>
      </section>

      <RecentPosts />

      <ContactSection />
    </div>
  );
}
