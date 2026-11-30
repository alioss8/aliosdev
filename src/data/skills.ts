export type SkillCategory =
  | "Diller"
  | "Frontend"
  | "Mobil & IoT"
  | "Backend & Veri"
  | "Platform"
  | "Araçlar";

export interface Skill {
  name: string;
  category: SkillCategory;
}

export const skills: Skill[] = [
  { name: "TypeScript", category: "Diller" },
  { name: "JavaScript", category: "Diller" },
  { name: "HTML", category: "Diller" },
  { name: "CSS", category: "Diller" },
  { name: "SQL", category: "Diller" },

  { name: "React", category: "Frontend" },
  { name: "Next.js (App Router)", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Redux Toolkit", category: "Frontend" },
  { name: "Vite", category: "Frontend" },
  { name: "next-intl", category: "Frontend" },

  { name: "React Native", category: "Mobil & IoT" },
  { name: "Expo", category: "Mobil & IoT" },
  { name: "Reanimated", category: "Mobil & IoT" },
  { name: "MQTT", category: "Mobil & IoT" },

  { name: "Node.js", category: "Backend & Veri" },
  { name: "Prisma", category: "Backend & Veri" },
  { name: "PostgreSQL", category: "Backend & Veri" },
  { name: "REST API", category: "Backend & Veri" },

  { name: "Chrome Extension (MV3)", category: "Platform" },
  { name: "PWA / Service Worker", category: "Platform" },
  { name: "Web Push", category: "Platform" },

  { name: "Git / GitHub", category: "Araçlar" },
  { name: "GitHub Actions", category: "Araçlar" },
  { name: "pnpm (monorepo)", category: "Araçlar" },
  { name: "Jest / Vitest", category: "Araçlar" },
  { name: "Playwright", category: "Araçlar" },
  { name: "Vercel", category: "Araçlar" },
  { name: "Neon", category: "Araçlar" },
];

export const skillCategories: SkillCategory[] = [
  "Diller",
  "Frontend",
  "Mobil & IoT",
  "Backend & Veri",
  "Platform",
  "Araçlar",
];
