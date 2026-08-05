"use client";

import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { useScore } from "@/components/providers/ScoreProvider";
import { ContactForm } from "@/components/sections/ContactForm";

const links = [
  {
    href: "mailto:aliosmanilik8@gmail.com",
    label: "aliosmanilik8@gmail.com",
    icon: Mail,
  },
  {
    href: "https://github.com/alioss8",
    label: "github.com/alioss8",
    icon: GithubIcon,
  },
  {
    href: "https://www.linkedin.com/in/aliosmanilik8",
    label: "linkedin.com/in/aliosmanilik8",
    icon: LinkedinIcon,
  },
];

export function ContactSection() {
  const { unlock } = useScore();

  return (
    <section id="contact" className="scroll-mt-20">
      <h2 className="text-2xl font-semibold tracking-tight">İletişim</h2>
      <p className="mt-4 max-w-xl text-foreground/70">
        Yeni bir proje, iş birliği ya da sadece merhaba demek için benimle
        iletişime geçebilirsin.
      </p>
      <ul className="mt-6 flex flex-col gap-3">
        {links.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              onClick={() => unlock("contact-click")}
              className="focus-visible:ring-foreground/40 flex w-fit items-center gap-2.5 rounded-full text-sm text-foreground/80 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:outline-none"
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </a>
          </li>
        ))}
      </ul>
      <ContactForm />
    </section>
  );
}
