export interface Achievement {
  id: string;
  label: string;
  points: number;
}

export const achievements: Achievement[] = [
  { id: "welcome", label: "Siteye hoş geldin", points: 10 },
  { id: "about", label: "Hakkımda'yı okudun", points: 10 },
  { id: "skills", label: "Yetenekleri gördün", points: 10 },
  { id: "project-click", label: "Bir projeye göz attın", points: 10 },
  { id: "cv-visit", label: "CV sayfasını ziyaret ettin", points: 10 },
  { id: "blog-visit", label: "Blogu keşfettin", points: 10 },
  { id: "blog-post", label: "Bir yazı okudun", points: 10 },
  { id: "contact-click", label: "İletişime geçtin", points: 10 },
  { id: "theme-toggle", label: "Temayı değiştirdin", points: 10 },
  { id: "footer", label: "Sayfanın sonuna ulaştın", points: 10 },
];

export const totalPoints = achievements.reduce((sum, a) => sum + a.points, 0);
