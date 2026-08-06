import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";

const socials = [
  { href: "https://github.com/alioss8", label: "GitHub", icon: GithubIcon },
  {
    href: "https://www.linkedin.com/in/aliosmanilik8",
    label: "LinkedIn",
    icon: LinkedinIcon,
  },
  { href: "mailto:aliosmanilik8@gmail.com", label: "E-posta", icon: Mail },
];

export function Footer() {
  return (
    <footer className="border-t border-black/10 print:hidden dark:border-white/10">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-foreground/70 sm:flex-row">
        <p>© {new Date().getFullYear()} Ali Osman Ilık</p>
        <div className="flex items-center gap-4">
          {socials.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="focus-visible:ring-foreground/40 rounded-full transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:outline-none"
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
