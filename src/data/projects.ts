export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  highlights: string[];
  /** Projeyi anlatan blog yazısının slug'ı — varsa kartta ve detay sayfasında "Blog yazısı" linki gösterilir. */
  blogSlug?: string;
  /** Ana sayfada gösterilecek öne çıkan projeler — false/undefined olanlar sadece /projects'te listelenir. */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "e-dijital-davetiye",
    title: "E-Dijital Davetiye",
    description:
      "Gerçek kullanıcıları olan, canlıda çalışan ticari bir dijital davetiye platformu.",
    tags: ["Next.js", "TypeScript", "REST API", "i18n", "SEO"],
    liveUrl: "https://edijitaldavetiye.com",
    featured: true,
    highlights: [
      "Kullanıcıların şablon, renk, font ve görselleri gerçek zamanlı değiştirebildiği editörün frontend'ini geliştiriyorum.",
      "RSVP bloğunu sıfırdan yazdım: üç durumlu katılım kartları (katılıyor / beklemede / katılmıyor), accent renginden türeyen tema sistemi, sonsuz kaydırmalı anı defteri.",
      "5 dilli (tr/en/de/fr/ru) lokalizasyon altyapısını kurdum ve sabit metinleri çeviri anahtarlarına taşıdım.",
    ],
  },
  {
    slug: "inviteva",
    title: "Inviteva",
    description: "Uluslararası pazara yönelik, kendi kurduğum dijital davetiye platformu.",
    tags: ["Next.js 15", "TypeScript", "next-intl", "GitHub Actions"],
    liveUrl: "https://inviteva.com",
    featured: true,
    highlights: [
      "Next.js 15 App Router üzerine kurdum; next-intl v4 ile 6 dilli (en/tr/es/fr/de/it) i18n mimarisi ve namespace bazlı çeviri dosyası bölümlemesi.",
      "İstemciye seçici mesaj gönderimi ile gereksiz çeviri verisinin client bundle'a taşınmasını engelledim.",
      "`next/og` ile dinamik OG görselleri ve çeviri anahtarı kaymasını (translation key drift) yakalayan bir GitHub Actions CI hattı kurdum.",
    ],
  },
  {
    slug: "pixelsquire",
    title: "PixelSquire",
    description:
      "Chrome eklentisi, PWA ve ortak bir Next.js API'sinden oluşan alışkanlık takip sistemi.",
    tags: [
      "TypeScript",
      "Next.js",
      "Chrome MV3",
      "PWA",
      "Web Push",
      "Prisma",
      "PostgreSQL",
      "Gemini API",
    ],
    repoUrl: "https://github.com/alioss8/pixelsquire",
    featured: true,
    highlights: [
      "Anonim başlangıç + Google OAuth ve iki tarafı birleştiren hesap merge akışı.",
      "Saat dilimine duyarlı gece özeti cron'u ve web push bildirimleri.",
      "Doğal dil komutlarını intent'e çeviren bir komut çubuğu (Gemini API).",
      "Tamamı ücretsiz katmanda çalışacak şekilde tasarlandı: Vercel + Neon PostgreSQL.",
    ],
  },
  {
    slug: "akilli-ev",
    title: "Akıllı Ev Uygulaması",
    description:
      "Işık, priz ve sıcaklık/nem sensörlerini telefondan ve tarayıcıdan yöneten; mobil (Expo) ve web (Vite) arayüzlerinin aynı TypeScript çekirdeğini paylaştığı akıllı ev uygulaması.",
    tags: ["React Native", "Expo", "React", "TypeScript", "pnpm monorepo", "Jest", "GitHub Actions"],
    repoUrl: "https://github.com/alioss8/smart-home-app",
    blogSlug: "akilli-ev-uygulamasi",
    featured: true,
    highlights: [
      "pnpm monorepo: iş mantığı framework'ten bağımsız bir çekirdek pakette; mobil ve web sadece görünümü yazıyor, React'e bağlantı useSyncExternalStore ile.",
      "DeviceAdapter arayüzü sayesinde uygulama, gecikme, hata ve sensör gürültüsünü taklit eden sahte bir ESP32 ile çalışıyor; gerçek cihaz (ESP32 + MQTT) ekranlar değişmeden takılabiliyor.",
      "İyimser güncelleme: düğme anında değişiyor, cihaz komutu reddederse geri alınıyor, kullanıcıya hata gösteriliyor ve telefon titriyor.",
      "Sahneler ve kenar tetiklemeli otomasyon motoru (\"sıcaklık 23°C'yi geçince lambayı kapat\"): kural, koşul doğru olduğu anda bir kez çalışıyor ve kullanıcının elle kontrolünü ezmiyor.",
      "Kütüphanesiz sensör grafiği, paketsiz ve tip güvenli TR/EN çeviri, AsyncStorage ile kalıcı ayarlar, Reanimated animasyonları ve ekran okuyucu desteği.",
      "Vitest + Jest testleri ve her PR'da tip kontrolü, test, web build ve mobil bundle çalıştıran GitHub Actions CI.",
    ],
  },
  {
    slug: "ebru-ilbasmis",
    title: "Ebru İlbasmış — Psikolog Web Sitesi",
    description:
      "Psikolog Ebru İlbasmış için geliştirdiğim ve yayına aldığım kurumsal web sitesi. Not: Ticari/müşteri projesi olduğu için kaynak kodu private repoda.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://ebruilbasmis.com",
    featured: true,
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
