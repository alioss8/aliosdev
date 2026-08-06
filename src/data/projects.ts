export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    slug: "pixelsquire",
    title: "PixelSquire",
    description:
      "Kullanıcıları günlük hedeflerine yönlendiren, tarayıcı eklentisi ve PWA'dan oluşan bir motivasyon uygulaması — halen geliştirme aşamasında.",
    tags: ["TypeScript", "Next.js", "Chrome Extension", "PWA"],
    repoUrl: "https://github.com/alioss8/pixelsquire",
    highlights: [
      "Chrome eklentisi (Manifest V3) + mobil/masaüstü PWA + ortak bir backend API'den oluşan çok parçalı bir mimari.",
      "Push notification'larla günlük 'streak' (seri) takibi yapan bir alışkanlık/motivasyon asistanı — tarayıcıda beliren bir maskotla.",
      "Sıfır maliyetli altyapı hedefiyle tasarlandı: Vercel hobby tier, Neon ücretsiz PostgreSQL, opsiyonel Gemini API entegrasyonu.",
    ],
  },
  {
    slug: "ebru-ilbasmis",
    title: "Ebru İlbasmış — Psikolog Web Sitesi",
    description:
      "Psikolog Ebru İlbasmış için geliştirdiğim ve yayına aldığım kurumsal web sitesi. Not: Ticari/müşteri projesi olduğu için kaynak kodu private repoda.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://ebruilbasmis.com",
    highlights: [
      "Bahçeşehir, Halkalı ve Başakşehir'deki hizmet bölgelerini, terapi yaklaşımlarını ve iletişim bilgilerini tanıtan kurumsal bir site.",
      "Next.js ve TypeScript ile geliştirildi, Tailwind CSS ile responsive tasarım uygulandı.",
      "Danışan adaylarının hizmetleri kolayca bulup iletişime geçebilmesi için SEO ve mobil uyumluluk gözetildi.",
    ],
  },
  {
    slug: "techcareer-clone",
    title: "Techcareer Clone",
    description:
      "Techcareer: UI Legends Frontend Domination Bootcamp mezuniyet projem — Techcareer.net'in statik bir klonu.",
    tags: ["HTML", "CSS", "JavaScript", "React"],
    repoUrl: "https://github.com/alioss8/Techcareer_Clone",
    liveUrl: "https://techcareer-clone-weld.vercel.app",
    highlights: [
      "HTML, CSS, JavaScript ve React odaklı 30 saatlik yoğun bootcamp programının mezuniyet projesi.",
      "Techcareer.net'in modern web prensipleriyle statik bir klonu geliştirildi.",
      "Responsive tasarım, component yapısı ve teknik sunum konularında pratik kazanıldı.",
    ],
  },
  {
    slug: "jotform-clone",
    title: "Jotform Clone",
    description:
      "Jotform staj başvurusu kapsamında geliştirdiğim, Jotform'un ana sayfasının React ile birebir klonu.",
    tags: ["React.js", "CSS", "Bootstrap"],
    repoUrl: "https://github.com/alioss8/Jotform-Clone",
    liveUrl: "https://jotform-clone.vercel.app",
    highlights: [
      "Jotform'un ana sayfasını React, CSS ve Bootstrap ile bileşen bazlı bir yapıda yeniden oluşturdum.",
      "Header, footer ve diğer bölümler tekrar kullanılabilir component'ler olarak tasarlandı.",
      "Mobil, tablet ve masaüstünde sorunsuz çalışan responsive bir arayüz hedeflendi.",
    ],
  },
  {
    slug: "jotform-hackathon",
    title: "Jotform Frontend Hackathon",
    description:
      "Hacettepe Teknokent'te düzenlenen ve sadece 25 kişinin seçildiği Jotform Frontend Hackathon'da 4 saat içinde React.js ile geliştirdiğim, sepet mantığına sahip form uygulaması.",
    tags: ["React.js"],
    repoUrl: "https://github.com/alioss8/JotformFrontendHackathon-20.04.2025",
    highlights: [
      "Hacettepe Teknokent'te düzenlenen, sadece 25 kişinin seçildiği özel bir hackathon etkinliği.",
      "4 saatlik süre içinde React.js kullanılarak sepet mantığına sahip bir form uygulaması geliştirildi.",
      "Zaman baskısı altında hızlı prototipleme ve state yönetimi pratiği.",
    ],
  },
];
