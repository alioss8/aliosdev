import Link from "next/link";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { navLinks } from "@/components/layout/navLinks";
import { CommandPaletteTrigger } from "@/components/command/CommandPaletteTrigger";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-background/80 backdrop-blur print:hidden dark:border-white/10">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-3 md:flex-wrap md:px-6 md:py-4">
        <Link
          href="/"
          className="focus-visible:ring-foreground/40 truncate rounded-sm font-semibold tracking-tight focus-visible:ring-2 focus-visible:outline-none"
        >
          Ali Osman Ilık
        </Link>
        <nav className="hidden flex-wrap items-center gap-x-5 gap-y-2 text-sm md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="focus-visible:ring-foreground/40 rounded-sm text-foreground/70 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:outline-none"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 md:gap-3">
          <CommandPaletteTrigger />
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
