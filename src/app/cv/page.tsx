import type { Metadata } from "next";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import { programs } from "@/data/programs";
import { languages } from "@/data/languages";
import { TimelineItem } from "@/components/ui/TimelineItem";
import { AchievementOnMount } from "@/components/gamification/AchievementOnMount";
import { PrintButton } from "@/components/ui/PrintButton";
import { siteName } from "@/lib/site";

export const metadata: Metadata = {
  title: "CV",
  description: "Ali Osman Ilık'ın deneyim, eğitim ve yetkinlik özgeçmişi.",
};

export default function CvPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-16 px-6 py-24">
      <AchievementOnMount id="cv-visit" />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">CV</h1>
          <p className="mt-2 text-foreground/60">{siteName} — Frontend Developer</p>
        </div>
        <PrintButton label="PDF olarak indir" />
      </div>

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
            <div key={program.title}>
              <p className="text-sm font-medium text-foreground/60">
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
