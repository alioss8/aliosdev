export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "ebru-ilbasmis",
    title: "Ebru İlbasmış — Psikolog Web Sitesi",
    description:
      "Psikolog Ebru İlbasmış için geliştirdiğim ve yayına aldığım kurumsal web sitesi. Not: Ticari/müşteri projesi olduğu için kaynak kodu private repoda.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://ebruilbasmis.com",
  },
  {
    slug: "techcareer-clone",
    title: "Techcareer Clone",
    description:
      "Techcareer: UI Legends Frontend Domination Bootcamp mezuniyet projem — Techcareer.net'in statik bir klonu.",
    tags: ["HTML", "CSS", "JavaScript", "React"],
    repoUrl: "https://github.com/alioss8/Techcareer_Clone",
    liveUrl: "https://techcareer-clone-weld.vercel.app",
  },
  {
    slug: "jotform-hackathon",
    title: "Jotform Frontend Hackathon",
    description:
      "Hacettepe Teknokent'te düzenlenen ve sadece 25 kişinin seçildiği Jotform Frontend Hackathon'da 4 saat içinde React.js ile geliştirdiğim, sepet mantığına sahip form uygulaması.",
    tags: ["React.js"],
    repoUrl: "https://github.com/alioss8/JotformFrontendHackathon-20.04.2025",
  },
];
