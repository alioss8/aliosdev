import Link from "next/link";

export function Hero() {
  return (
    <section className="flex flex-col gap-4">
      <p className="text-sm font-medium text-foreground/60">Merhaba, ben</p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        Ali Osman Ilık
      </h1>
      <p className="text-lg font-medium text-foreground/80">
        Software Engineer · AI Applications
      </p>
      <p className="max-w-xl text-lg text-foreground/70">
        Next.js ve TypeScript ile canlıda gerçek kullanıcıları olan ürünler
        geliştiriyorum. Son dönemde LLM entegrasyonu, MCP server&apos;ları ve AI
        ajanlarıyla çalışıyorum: PixelSquire&apos;da Gemini ile doğal dil
        komutları, kendi MCP server&apos;ım ve kod tabanlarını haritalayan
        codegraph bunlardan bazıları.
      </p>
      <div className="mt-2 flex flex-wrap gap-3">
        <Link
          href="#projects"
          className="focus-visible:ring-foreground/40 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none"
        >
          Projelerimi Gör
        </Link>
        <Link
          href="#contact"
          className="focus-visible:ring-foreground/40 rounded-full border border-black/10 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-black/4 focus-visible:ring-2 focus-visible:outline-none dark:border-white/15 dark:hover:bg-white/8"
        >
          İletişime Geç
        </Link>
      </div>
    </section>
  );
}
