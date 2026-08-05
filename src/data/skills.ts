export type SkillCategory = "Diller" | "Framework & Kütüphaneler" | "Araçlar";

export interface Skill {
  name: string;
  category: SkillCategory;
}

export const skills: Skill[] = [
  { name: "JavaScript", category: "Diller" },
  { name: "TypeScript", category: "Diller" },
  { name: "HTML", category: "Diller" },
  { name: "CSS", category: "Diller" },
  { name: "React.js", category: "Framework & Kütüphaneler" },
  { name: "Next.js", category: "Framework & Kütüphaneler" },
  { name: "Tailwind CSS", category: "Framework & Kütüphaneler" },
  { name: "Redux Toolkit", category: "Framework & Kütüphaneler" },
  { name: "Git / GitHub", category: "Araçlar" },
];

export const skillCategories: SkillCategory[] = [
  "Diller",
  "Framework & Kütüphaneler",
  "Araçlar",
];
