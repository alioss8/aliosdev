export interface ProgramEntry {
  type: "Bootcamp" | "Hackathon";
  title: string;
  description: string;
}

export const programs: ProgramEntry[] = [
  {
    type: "Bootcamp",
    title: "Techcareer: UI Legends Frontend Domination Bootcamp (30 saat)",
    description:
      "HTML, CSS, JavaScript ve React odaklı yoğun eğitim programını tamamladım; modern web prensipleriyle Techcareer.net klonunu geliştirdim. Responsive tasarım, component yapısı ve teknik sunum konularında yetkinlik kazandım.",
  },
  {
    type: "Bootcamp",
    title: "Özgür Yazılım Kış Kampı — Frontend 101 (26 saat)",
    description:
      "Anadolu Üniversitesi'nde HTML, CSS, JS, jQuery ve React temelleri üzerine eğitim aldım; özgür yazılım felsefesi çerçevesinde eğitmenler eşliğinde bir uygulama projesi geliştirdim.",
  },
  {
    type: "Hackathon",
    title: "Jotform Frontend Hackathon — Hacettepe Teknokent",
    description:
      "Sadece 25 kişinin seçildiği bu özel etkinliğe katılmaya hak kazandım; 4 saat içinde React.js kullanarak sepet mantığına sahip bir form uygulaması geliştirdim.",
  },
];
