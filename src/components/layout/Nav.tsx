import Link from "next/link";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { CommandPaletteTrigger } from "@/components/command/CommandPaletteTrigger";

const links = [
  { href: "/#about", label: "Hakkımda" },
  { href: "/#skills", label: "Yetenekler" },
  { href: "/#projects", label: "Projeler" },
  { href: "/cv", label: "CV" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "İletişim" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-background/80 backdrop-blur print:hidden dark:border-white/10">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link
          href="/"
          className="focus-visible:ring-foreground/40 rounded-sm font-semibold tracking-tight focus-visible:ring-2 focus-visible:outline-none"
        >
          Ali Osman İlik
        </Link>
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="focus-visible:ring-foreground/40 rounded-sm text-foreground/70 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:outline-none"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <CommandPaletteTrigger />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
