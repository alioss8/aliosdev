export function About() {
  return (
    <section id="about" className="scroll-mt-20">
      <h2 className="text-2xl font-semibold tracking-tight">Hakkımda</h2>
      <div className="mt-4 flex max-w-2xl flex-col gap-4 text-foreground/70">
        <p>
          Next.js ve TypeScript ile ticari web uygulamaları geliştiriyorum.
          E-Dijital Davetiye&apos;de kullanıcıların kendi davetiye sitelerini
          gerçek zamanlı özelleştirebildiği platformun frontend&apos;ini
          geliştiriyorum — RSVP akışları, 5 dilli lokalizasyon altyapısı ve
          SEO tarafı benim sorumluluğumda.
        </p>
        <p>
          Paralelde kendi ürünlerimi kuruyorum: Inviteva&apos;da uluslararası
          pazara yönelik 6 dilli bir davetiye platformunu Next.js 15 App
          Router üzerine sıfırdan inşa ettim; PixelSquire&apos;da Chrome
          eklentisi, PWA ve ortak bir API&apos;den oluşan bir sistemi uçtan
          uca yazıyorum.
        </p>
        <p>
          Ağırlığım frontend&apos;te ama iş gerektirdiğinde Prisma ve
          PostgreSQL ile veri katmanını, API&apos;yi ve deploy hattını da
          kendim kuruyorum.
        </p>
      </div>
    </section>
  );
}
