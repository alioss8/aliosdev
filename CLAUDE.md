@AGENTS.md

# Ali Osman İlik — Portfolyo Sitesi

## Proje Özeti

Kişisel portfolyo sitesi. İki amacı var: (1) yayınlanabilir bir portfolyo sitesi ortaya çıkarmak, (2) Claude Code ile agent/context kullanımını iyi bir iş akışıyla (küçük milestone'lar, kalıcı context, TodoWrite) pratik etmek.

## Tech Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4 (config dosyası yok — ayarlar `src/app/globals.css` içinde `@theme` ve `@custom-variant` ile yapılıyor)
- Dark mode: `next-themes` (`attribute="class"`), Tailwind tarafında `@custom-variant dark (&:where(.dark, .dark *));` ile eşleşiyor
- İkonlar: `lucide-react`
- Blog: `gray-matter` + `next-mdx-remote/rsc`
- Deploy: Vercel
- Next.js 16: dinamik route `params` (ve `searchParams`) artık `Promise` — `page.tsx`/`generateMetadata` içinde `await params` ile çözülmeli (bkz. `AGENTS.md`).

## Klasör Yapısı

```
src/app/            route'lar (page.tsx, layout.tsx, cv/, blog/, blog/[slug]/)
src/components/
  layout/            Nav, Footer, ThemeToggle — site geneli iskelet
  providers/          ThemeProvider, ScoreProvider gibi context sağlayıcılar
  sections/           Hero, About, SkillsGrid, ProjectsGrid, ContactSection — home page'e gömülen bloklar
  ui/                 ProjectCard, SkillBadge, TimelineItem, Badge gibi küçük, tekrar kullanılabilir sunum bileşenleri
  blog/               PostCard, MDXComponents
  gamification/        ViewTrigger, AchievementOnMount, ScoreBadge, AchievementToast
  effects/             Starfield (CSS yıldız arka planı)
src/data/            skills.ts, projects.ts, experience.ts, education.ts — tipli içerik kaynakları
src/lib/             utils.ts (cn() helper), blog.ts (getAllPosts/getPostBySlug), achievements.ts (oyunlaştırma puan tanımları)
content/blog/        *.mdx blog yazıları (frontmatter: title, date, summary, tags)
```

## İçerik Ekleme Kuralları

- **Yeni proje** → `src/data/projects.ts` içindeki diziye bir obje ekle (`slug, title, description, tags, repoUrl, liveUrl, image, featured`).
- **Yeni yetenek/skill** → `src/data/skills.ts` içine `{ name, category, icon }` ekle.
- **Yeni CV/deneyim kaydı** → `src/data/experience.ts` veya `education.ts` içine `{ role, org, start, end, bullets[] }` ekle.
- **Yeni bootcamp/hackathon kaydı** → `src/data/programs.ts` içine `{ type: "Bootcamp" | "Hackathon", title, description }` ekle.
- **Yeni dil kaydı** → `src/data/languages.ts` içine `{ name, level }` ekle.
- **Yeni blog yazısı** → `content/blog/` altına yeni bir `.mdx` dosyası ekle, frontmatter'da `title, date, summary, tags` olsun.
- CMS veya veritabanı yok — her şey repo içinde, git ile versiyonlanıyor.

## Stil Kuralları

- Sadece Tailwind class'ları kullanılıyor; CSS modülü/ayrı stylesheet yok.
- Dark mode class tabanlı (next-themes `attribute="class"`) — `dark:` prefix'i `.dark` selector'üne bağlı, `prefers-color-scheme` media query'sine değil.
- Koşullu class birleştirme için `cn()` (`src/lib/utils.ts`) kullan, ham template string yerine.

## Component Kuralları

- `ui/`: dumb, tekrar kullanılabilir, veri almayan/prop ile beslenen sunum bileşenleri.
- `sections/`: `ui/` + `data/` birleştirip home page'e (`app/page.tsx`) veya `cv/page.tsx`'e gömülen bloklar.
- `layout/`: site geneli iskelet (Nav, Footer, ThemeToggle).
- Yeni component eklemeden önce `ui/` altında zaten var olan bir bileşenin genişletilip genişletilemeyeceğine bak.

## Komutlar

- `npm run dev` — local geliştirme sunucusu
- `npm run build` — production build
- `npm run lint` — ESLint
- `npx tsc --noEmit` — tip kontrolü

## Oyunlaştırma (Puan Sistemi)

- Toplam 100 puan, 10 başarım x 10 puan (`src/lib/achievements.ts` — tek kaynak, yeni başarım eklemek için buraya bir kayıt eklemek yeterli).
- Durum `localStorage` (`aliosdev-achievements` anahtarı) içinde saklanıyor; backend yok.
- `ScoreProvider` (`src/components/providers/ScoreProvider.tsx`) kök layout'ta context olarak sağlanıyor; `useScore()` ile `unlock(id)` çağrılır, `unlock` idempotent'tir (aynı id ikinci kez tetiklenirse hiçbir şey olmaz).
- Tetikleyici türleri:
  - **Görünürlük tabanlı** → `<ViewTrigger achievementId="...">` ile bölümü sar (IntersectionObserver, %40 görünürlükte tek seferlik tetiklenir).
  - **Sayfa ziyareti tabanlı** → sayfanın içine `<AchievementOnMount id="..." />` koy (server component sayfalarda da kullanılabilir, kendisi "use client").
  - **Tıklama tabanlı** → ilgili component'i "use client" yap, `useScore().unlock(id)`'i onClick içinde çağır.
- `ScoreBadge` sağ altta sabit puan rozeti + başarım checklist popover'ı; `AchievementToast` yeni başarım kazanılınca üstte kısa bildirim gösterir.
- Yeni bir başarım eklerken: `achievements.ts`'e kayıt ekle → ilgili yere tetikleyiciyi bağla → toplam puanı (`totalPoints`) otomatik güncellenir (elle toplama gerekmez).

## Yıldız Arka Planı

- `src/components/effects/Starfield.tsx` + `globals.css`'teki `.stars-layer-sm/lg` — tamamen CSS (`radial-gradient` + `@keyframes twinkle`), JS/`Math.random()` yok (hydration mismatch riski olmaması için bilinçli tercih).
- `currentColor` kullanıyor (`text-foreground/80` wrapper'dan miras alıyor) — light/dark tema değişince otomatik uyumlanır.
- `prefers-reduced-motion: reduce` için animasyon kapatılıyor.

## Deploy Notları

- Vercel, Next.js'i otomatik algılıyor; `vercel.json` yok.
- MVP için env var gerekmiyor. Gerçek contact formu eklenirse (M6, opsiyonel) `RESEND_API_KEY` Vercel proje ayarlarına + `.env.example` repoya eklenecek.

## Milestone / Roadmap Durumu

- [x] M1 — Scaffold + layout + nav/theme
- [x] M2 — Hakkımda + Yetenekler
- [x] M3 — Projeler
- [x] M4 — CV / Deneyim
- [x] M5 — Blog (MDX)
- [x] M6 — İletişim + cila + deploy

## Agent İş Akışı Kuralları

- Her milestone kendi oturumu, kendi TodoWrite listesi ve sonunda bir commit ile ilerler.
- Yeni bir bağımlılık eklemeden önce kullanıcıya sor.
- Diff'leri dar tut — o milestone'un kapsamı dışına taşma.
- GitHub push, Vercel bağlantısı gibi paylaşılan/geri alınması zor işlemlerden önce kullanıcıya onayı sor.
