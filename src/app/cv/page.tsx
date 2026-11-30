import type { Metadata } from "next";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import { programs } from "@/data/programs";
import { languages } from "@/data/languages";
import { contactLinks } from "@/data/contact";
import { cvProjects, cvSummary } from "@/data/cv";
import { projects } from "@/data/projects";
import { skillCategories, skills } from "@/data/skills";
import { TimelineItem } from "@/components/ui/TimelineItem";
import { AchievementOnMount } from "@/components/gamification/AchievementOnMount";
import { DownloadCvButton } from "@/components/ui/DownloadCvButton";
import { siteName, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "CV",
  description: "Ali Osman Ilık'ın deneyim, eğitim ve yetkinlik özgeçmişi.",
};

const shownProjects = cvProjects.flatMap((item) => {
  const project = projects.find((p) => p.slug === item.slug);
  return project ? [{ ...item, project }] : [];
});

export default function CvPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-16 px-6 py-24 print:gap-8 print:py-0">
      <AchievementOnMount id="cv-visit" />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-foreground/50 print:hidden">CV</p>
          <h1 className="text-3xl font-semibold tracking-tight">{siteName}</h1>
          <p className="mt-2 text-foreground/60">
            Frontend Developer · React & React Native
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-foreground/70">
            {contactLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="underline-offset-4 hover:underline"
                  {...(link.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <DownloadCvButton label="PDF olarak indir" />
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Profil</h2>
        <p className="text-sm leading-relaxed text-foreground/70">{cvSummary}</p>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-xl font-semibold tracking-tight">Deneyim</h2>
        <div className="flex flex-col gap-8">
          {experience.map((item) => (
            <TimelineItem
              key={`${item.org}-${item.role}`}
              title={item.role}
              subtitle={item.org}
              period={`${item.start} – ${item.end}`}
              bullets={item.bullets}
            />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-xl font-semibold tracking-tight">Öne Çıkan Projeler</h2>
        <div className="flex flex-col gap-6">
          {shownProjects.map(({ slug, bullets, project }) => (
            <div key={slug} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-semibold">{project.title}</h3>
                <a
                  href={`${siteUrl}/projects/${slug}`}
                  className="text-sm text-foreground/50 underline-offset-4 hover:underline"
                >
                  {`aliosmanilik.dev/projects/${slug}`}
                </a>
              </div>
              <p className="mt-1 text-sm text-foreground/60">
                {project.tags.join(" · ")}
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-foreground/70">
                {bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Yetenekler</h2>
        <dl className="flex flex-col gap-1 text-sm">
          {skillCategories.map((category) => (
            <div key={category} className="flex flex-wrap gap-x-2">
              <dt className="font-medium">{category}:</dt>
              <dd className="text-foreground/70">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => skill.name)
                  .join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-xl font-semibold tracking-tight">Eğitim</h2>
        <div className="flex flex-col gap-8">
          {education.map((item) => (
            <TimelineItem
              key={item.school}
              title={item.degree}
              subtitle={item.school}
              period={`${item.start} – ${item.end}`}
            />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold tracking-tight">
          Bootcamp &amp; Hackathon
        </h2>
        <div className="flex flex-col gap-4">
          {programs.map((program) => (
            <div key={program.title} className="break-inside-avoid">
              <p className="text-sm font-medium text-foreground/60 break-after-avoid">
                {program.type}
              </p>
              <h3 className="font-semibold">{program.title}</h3>
              <p className="mt-1 text-sm text-foreground/70">
                {program.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">
          Yabancı Diller
        </h2>
        <ul className="flex flex-col gap-1 text-sm text-foreground/70">
          {languages.map((language) => (
            <li key={language.name}>
              {language.name}: {language.level}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
