@AGENTS.md

# Ali Osman Ilık — Portfolyo Sitesi

## Proje Özeti

Kişisel portfolyo sitesi. İki amacı var: (1) yayınlanabilir bir portfolyo sitesi ortaya çıkarmak, (2) Claude Code ile agent/context kullanımını iyi bir iş akışıyla (küçük milestone'lar, kalıcı context, TodoWrite) pratik etmek.

**İsim yazımı:** Sahibinin adı sitede her yerde **"Ali Osman Ilık"** (büyük noktasız I, küçük noktasız ı) olarak yazılmalı — "İlik" ya da başka bir varyasyon değil. Tek kaynak `src/lib/site.ts`'teki `siteName` — yeni bir yerde ismi göstermen gerekirse hardcode etmek yerine oradan import et.

## Tech Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4 (config dosyası yok — ayarlar `src/app/globals.css` içinde `@theme` ve `@custom-variant` ile yapılıyor)
- Dark mode: `next-themes` (`attribute="class"`), Tailwind tarafında `@custom-variant dark (&:where(.dark, .dark *));` ile eşleşiyor
- İkonlar: `lucide-react`
- Blog: `gray-matter` + `next-mdx-remote/rsc`
- İletişim formu: `resend` (API route üzerinden, `RESEND_API_KEY` gerektirir)
- Analytics: `@vercel/analytics`
- Deploy: Vercel
- Next.js 16: dinamik route `params` (ve `searchParams`) artık `Promise` — `page.tsx`/`generateMetadata` içinde `await params` ile çözülmeli (bkz. `AGENTS.md`).

## Klasör Yapısı

```
src/app/            route'lar
  page.tsx, layout.tsx, not-found.tsx
  cv/, blog/, blog/[slug]/
  projects/, projects/[slug]/
  api/contact/route.ts          — iletişim formu POST endpoint'i
  api/og/project/[slug]/route.tsx — next/og ile üretilen proje kart görselleri
src/components/
  layout/            Nav, Footer, ThemeToggle — site geneli iskelet
  providers/          ThemeProvider, ScoreProvider gibi context sağlayıcılar
  sections/           Hero, About, SkillsGrid, ProjectsGrid, ContactSection, ContactForm — home page'e gömülen bloklar
  ui/                 ProjectCard, SkillBadge, TimelineItem, PrintButton gibi küçük, tekrar kullanılabilir sunum bileşenleri
  blog/               PostCard, MDXComponents
  gamification/        ViewTrigger, AchievementOnMount, ScoreBadge, AchievementToast, Confetti
  command/             CommandPalette, CommandPaletteTrigger (Cmd/Ctrl+K)
  effects/             Starfield (CSS yıldız arka planı)
src/data/            skills.ts, projects.ts, experience.ts, education.ts — tipli içerik kaynakları
src/lib/             utils.ts (cn() helper), blog.ts (getAllPosts/getPostBySlug), achievements.ts (oyunlaştırma puan tanımları), achievementStore.ts, commandPaletteStore.ts (useSyncExternalStore tabanlı harici store'lar)
content/blog/        *.mdx blog yazıları (frontmatter: title, date, summary, tags)
```

## İçerik Ekleme Kuralları

- **Yeni proje** → `src/data/projects.ts` içindeki diziye bir obje ekle (`slug, title, description, tags, repoUrl, liveUrl, highlights[], featured?`). Kart/detay sayfası görseli otomatik üretilir (`/api/og/project/[slug]`), ayrı bir dosya yüklemek gerekmez. `featured: true` olanlar ana sayfada gösterilir; hepsi `/projects`'te listelenir (bkz. "Proje Görselleri ve Detay Sayfaları").
- **Yeni yetenek/skill** → `src/data/skills.ts` içine `{ name, category }` ekle (kategoriler: Diller, Frontend, Backend & Veri, Platform, Araçlar).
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
- `npm run test:e2e` — Playwright smoke testleri (build + start otomatik)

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

## Cmd/Ctrl+K Komut Paleti

- `src/components/command/CommandPalette.tsx` — hand-rolled (yeni dependency yok), `commandPaletteStore.ts` (useSyncExternalStore tabanlı) ile açık/kapalı durumu tutuluyor.
- `commands` dizisine yeni bir kayıt eklemek yeni bir komut eklemek için yeterli (`{ id, label, group, action }`).
- `CommandPaletteTrigger` Nav'da görünen ⌘K butonu — klavye kısayolu bilmeyenler için keşif noktası.

## Proje Görselleri ve Detay Sayfaları

- `/api/og/project/[slug]/route.tsx` — `next/og` (`ImageResponse`) ile proje başlığı + etiketlerinden generate edilen kart görseli, build-time'da statik olarak üretilir (`generateStaticParams`). Gerçek screenshot/asset yüklemeye gerek yok.
- `/projects` (tüm projeler) ve `/projects/[slug]` (case-study detay sayfası, `highlights[]` alanını render eder) route'ları eklendi.
- **Ana sayfa vs `/projects` farkı:** `ProjectsGrid`'e `featuredOnly` prop'u verilirse (`page.tsx`'te öyle) sadece `featured: true` projeler gösterilir; `/projects/page.tsx` prop vermeden tüm projeleri (arşiv dahil) listeler. İki sayfa birbirinin aynısı olmasın diye bilinçli bir ayrım.

## CV PDF İndirme

- Gerçek bir PDF dosyası üretmiyoruz — `/cv` sayfasındaki "PDF olarak indir" butonu (`PrintButton`) `window.print()` tetikliyor; kullanıcı tarayıcının "PDF olarak kaydet" seçeneğiyle indiriyor.
- Nav, Footer, Starfield, ScoreBadge, AchievementToast, Confetti, CommandPalette gibi UI-only elemanlar `print:hidden` ile yazdırmada gizleniyor; `globals.css`'teki `@media print` bloğu tema ne olursa olsun açık renk şemasını zorluyor (okunabilir çıktı için).

## 100/100 Konfeti

- `src/components/gamification/Confetti.tsx` — canvas + `requestAnimationFrame` ile hand-rolled (yeni dependency yok), `score === total` olduğunda bir kez tetiklenir (`useRef` guard), `prefers-reduced-motion` saygılı.

## İletişim Formu (Resend)

- `src/components/sections/ContactForm.tsx` (client, fetch ile `/api/contact`'a POST) + `src/app/api/contact/route.ts` (server, `resend` paketi).
- **`RESEND_API_KEY` ortam değişkeni olmadan form 503 döner** ve kullanıcıya "form şu an devre dışı" mesajı gösterilir — mailto/GitHub/LinkedIn linkleri her zaman çalışır durumda kalır.
- Key `.env.local`'de (gitignore'lu, gerçek değer içerir) — Vercel'e de proje ayarlarından aynı key eklenmeli ki production'da da çalışsın.
- Gönderen adres şu an Resend'in sandbox adresi (`onboarding@resend.dev`) — özel domain doğrulanırsa `route.ts`'teki `from` alanı güncellenmeli.
- **Honeypot spam koruması:** görünmez `website` alanı — bir bot onu doldurursa route sessizce `{ ok: true }` döner, e-posta gönderilmez (bkz. `route.ts`).
- **⚠️ Güvenlik notu:** `.env.example` SADECE placeholder içermeli, asla gerçek key içermemeli — public repoya gidiyor. Gerçek key'ler yalnızca `.env.local`'de olmalı. Bir kere gerçek key yanlışlıkla `.env.example`'a yazılmıştı, commit edilmeden yakalanıp düzeltildi — bu dosyayı elle düzenlerken dikkatli ol.

## Favicon / App Icon

- `src/app/icon.tsx` (32×32) ve `src/app/apple-icon.tsx` (180×180) — `next/og` `ImageResponse` ile generate edilen "A" / "Aİ" monogram, marka gradyanıyla uyumlu. Varsayılan Next.js favicon'u ve kullanılmayan örnek SVG'ler (`public/*.svg`) kaldırıldı.

## SEO: JSON-LD Structured Data

- `src/components/seo/JsonLd.tsx` — basit bir `<script type="application/ld+json">` wrapper'ı.
- Ana sayfada `Person` şeması (`src/app/page.tsx`), her blog yazısında `BlogPosting` şeması (`src/app/blog/[slug]/page.tsx`) render ediliyor.

## Blog Ek Özellikleri

- **Okuma süresi:** `src/lib/blog.ts`'teki `calculateReadingTime()` — kelime sayısı / 200 wpm, `PostMeta.readingTime` alanında.
- **RSS feed:** `src/app/blog/feed.xml/route.ts` — `getAllPosts()`'tan RSS 2.0 XML üretir, `/blog` sayfasında link var.
- **Yazı başına OG görseli:** `/api/og/blog/[slug]/route.tsx` (proje görselleriyle aynı pattern) — `generateMetadata`'da `openGraph.images`'e bağlı.

## Erişilebilirlik

- Skip-link (`#main-content`'e atlayan, sadece focus'ta görünen link) kök layout'ta.
- Form alanlarında `placeholder` yanında gerçek (`sr-only`) `<label>`'lar var — sadece placeholder'a güvenmiyoruz.
- `ScoreBadge` popover'ı `role="region"` + `aria-label` ile işaretli; `CommandPalette` zaten `role="dialog"` + `aria-modal`.
- Tüm interaktif elemanlarda `focus-visible` ring'i var (bkz. Stil Kuralları).

## E2E Testler (Playwright)

- `e2e/smoke.spec.ts` — ana sayfa, navigasyon (CV/Blog/Projeler), 404, tema değiştirme, komut paleti, iletişim formu gönderimi için temel smoke testler.
- `npm run test:e2e` çalıştırır — `playwright.config.ts`'teki `webServer` otomatik `npm run build && npm run start` yapıp sunucuyu ayağa kaldırıyor.
- Not: komut paleti testi klavye kısayolu (Ctrl+K) yerine görünür ⌘K butonuna tıklıyor — bazı tarayıcılarda Ctrl+K adres çubuğuyla çakışabiliyor, buton her zaman güvenilir.

## Deploy Notları

- Vercel, Next.js'i otomatik algılıyor; `vercel.json` yok.
- **`RESEND_API_KEY`** — iletişim formunun gerçekten e-posta göndermesi için gerekli (yukarıya bkz). Yoksa form nazikçe devre dışı kalır, site genel olarak bozulmaz.
- `@vercel/analytics` otomatik çalışır, ek env var/kurulum gerektirmez (yalnızca Vercel'de deploy edilince veri toplamaya başlar).

## Milestone / Roadmap Durumu

- [x] M1 — Scaffold + layout + nav/theme
- [x] M2 — Hakkımda + Yetenekler
- [x] M3 — Projeler
- [x] M4 — CV / Deneyim
- [x] M5 — Blog (MDX)
- [x] M6 — İletişim + cila + deploy
- [x] M7 — Oyunlaştırma (100 puan) + yıldız arka planı
- [x] M8 — Font (Space Grotesk + JetBrains Mono)
- [x] M9 — 404, proje görselleri/detay sayfaları, konfeti, komut paleti, Vercel Analytics, CV PDF, iletişim formu (Resend key bekliyor)
- [x] M10 — Favicon, JSON-LD, honeypot, blog (okuma süresi + RSS + OG görseli + gerçek içerik), Playwright smoke testleri, a11y geçişi, isim yazımı tutarlılığı, Resend key aktif
- [x] M11 — İçerik derinleştirme: E-Dijital Davetiye + Inviteva proje kartları, PixelSquire detaylandırma, Jotform Clone kaldırıldı, skills yeniden yapılandırıldı (Backend & Veri, Platform), Hakkımda yeniden yazıldı, ana sayfa/`/projects` ayrımı (`featured`), ana sayfaya Son Yazılar bloğu, `twitter:` meta bug fix
- [ ] M12 — İngilizce dil desteği (i18n) — büyük kapsamlı, ayrı faz

## İçerik Doğruluğu — ÖNEMLİ

Bu site gerçek bir kişinin profesyonel kimliği/CV'si. Bir kez, kullanıcının paylaştığı bir "portfolyo değerlendirme" dosyası **var olmayan iki proje** ("Inviteva" ilk seferde, "Site Crawler") ve doğrulanamayan çok spesifik teknik detaylar içeriyordu — `gh repo list` ile kontrol edilip kullanıcıya doğrudan soruldu, biri gerçek çıktı (Inviteva, private repo) biri uydurmaydı (Site Crawler, eklenmedi).

**Kural:** Kullanıcı dışındaki bir kaynaktan (yapıştırılan dosya, değerlendirme metni, üçüncü taraf içerik) gelen ve siteye eklenmesi istenen **yeni bir iş/proje/başarı iddiası** varsa — özellikle daha önce hiç bahsedilmemişse — körü körüne eklemeden önce:
1. Mümkünse doğrula (`gh repo list`, mevcut CV/experience.ts verisiyle çapraz kontrol, canlı URL'yi `curl` ile test et).
2. Doğrulayamıyorsan kullanıcıya doğrudan sor — "bu gerçek mi?" demekten çekinme, bu bir itham değil, gerçek bir profesyonel siteye yanlış bilgi koymanın bedeli ağır olur.
3. Kullanıcının kendi yazdığı/onayladığı CV (PDF, doğrudan mesaj) her zaman en güvenilir kaynak; üçüncü taraf "değerlendirme"/"analiz" dosyaları değil.

## Agent İş Akışı Kuralları

- Her milestone kendi oturumu, kendi TodoWrite listesi ve sonunda bir commit ile ilerler.
- Yeni bir bağımlılık eklemeden önce kullanıcıya sor.
- Diff'leri dar tut — o milestone'un kapsamı dışına taşma.
- GitHub push, Vercel bağlantısı gibi paylaşılan/geri alınması zor işlemlerden önce kullanıcıya onayı sor.
