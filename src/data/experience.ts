export interface ExperienceEntry {
  role: string;
  org: string;
  start: string;
  end: string;
  bullets: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: "Frontend Developer",
    org: "E-Dijital Davetiye",
    start: "Haziran 2025",
    end: "Günümüz",
    bullets: [
      "Kullanıcıların kendilerine özel web siteleri tasarlayabildiği bir dijital davetiye platformunun frontend geliştirmesini gerçekleştirdim.",
      "Next.js ve TypeScript kullanarak veri akışını yönetmek ve REST API entegrasyonlarını sağlamak için Backend Geliştirici ile koordineli çalıştım.",
      "Kullanıcıların renkleri, fontları ve görselleri gerçek zamanlı olarak özelleştirebildiği bir sürükle-bırak (drag-and-drop) editörü geliştirdim.",
      "Yüksek kaliteli bir kullanıcı deneyimi sağlamak için SEO optimizasyonuna ve mobil uyumluluğa odaklandım.",
    ],
  },
  {
    role: "Frontend Stajyeri",
    org: "CranioCatch",
    start: "Temmuz 2025",
    end: "Ağustos 2025",
    bullets: [
      "Web uygulamaları üzerinde manuel testler gerçekleştirerek hataları (bug) tespit ettim ve dokümante ettim.",
      "UI/UX sorunlarını yazılım ekibine raporlayarak ve kodlayarak genel ürün kalitesinin artırılmasına katkıda bulundum.",
    ],
  },
];
