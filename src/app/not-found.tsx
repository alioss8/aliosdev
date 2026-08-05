import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start gap-4 px-6 py-32">
      <p className="text-sm font-medium text-foreground/60">404</p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        Bu sayfa kayıplarda
      </h1>
      <p className="max-w-xl text-lg text-foreground/70">
        Aradığın sayfa taşınmış ya da hiç var olmamış olabilir. Ana sayfaya
        dönüp oradan devam edebilirsin.
      </p>
      <Link
        href="/"
        className="focus-visible:ring-foreground/40 mt-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none"
      >
        Ana Sayfaya Dön
      </Link>
    </div>
  );
}
