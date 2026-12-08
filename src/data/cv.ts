export const cvSummary =
  "Next.js ve TypeScript ile canlıda gerçek kullanıcıları olan ürünler geliştiren Software Engineer. LLM entegrasyonu (Gemini API, Claude), MCP server'ları ve AI ajanlarıyla çalışıyorum; PixelSquire'da doğal dil komutlarını ve kendi MCP server'ımı, ayrıca kod tabanlarını haritalayan codegraph aracını geliştirdim. Şu an Python, RAG ve agentic iş akışları öğreniyorum.";

export interface CvProject {
  /** `projects.ts` içindeki slug — link proje detay sayfasına gider. */
  slug: string;
  bullets: string[];
}

/** CV'de gösterilen projeler, sırasıyla. */
export const cvProjects: CvProject[] = [
  {
    slug: "akilli-ev",
    bullets: [
      "Expo + TypeScript mobil ve React + Vite web arayüzü; iş mantığı pnpm monorepo'da framework'ten bağımsız ortak bir çekirdek pakette.",
      "DeviceAdapter arayüzü: uygulama sahte bir ESP32 ile çalışıyor, gerçek cihaz (ESP32 + MQTT) ekranlar değişmeden takılabiliyor.",
      "İyimser güncelleme ve geri alma, sahne ve otomasyon motoru, TR/EN çeviri, Reanimated animasyonları ve ekran okuyucu desteği.",
      "Vitest + Jest testleri ve her PR'da tip kontrolü, test ve build çalıştıran GitHub Actions CI.",
    ],
  },
  {
    slug: "e-dijital-davetiye",
    bullets: [
      "Canlıda gerçek kullanıcıları olan platformda gerçek zamanlı editör, RSVP bloğu ve 5 dilli i18n altyapısı.",
    ],
  },
  {
    slug: "inviteva",
    bullets: [
      "Next.js 15 + next-intl ile 6 dilli mimari, dinamik OG görselleri ve çeviri anahtarı kaymasını yakalayan CI.",
    ],
  },
  {
    slug: "pixelsquire",
    bullets: [
      "Chrome eklentisi (MV3), PWA ve ortak Next.js API'si; Google OAuth, web push ve Gemini API ile doğal dil komutları.",
    ],
  },
];
