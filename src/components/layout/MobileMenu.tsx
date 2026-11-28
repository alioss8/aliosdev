"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/components/layout/navLinks";

const PANEL_ID = "mobile-menu";

// Sadece md altı ekranlarda görünen hamburger menü. Masaüstünde Nav'daki
// yatay link listesi kullanılıyor, bu bileşen md:hidden ile gizleniyor.
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    // Menü açıkken arkadaki sayfa kaymasın.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Klavye kullanıcısı için odağı ilk linke taşı.
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    // Menü paneli ve hamburger butonu dışında bir yere dokunulursa kapat.
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (
        panelRef.current?.contains(target) ||
        buttonRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    }

    // Ekran masaüstü genişliğine büyürse menüyü kapat (scroll kilidi kalmasın).
    const desktop = window.matchMedia("(min-width: 48rem)");
    function onBreakpointChange(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onBreakpointChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onBreakpointChange);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
        className="focus-visible:ring-foreground/40 flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-foreground transition-colors hover:bg-black/4 focus-visible:ring-2 focus-visible:outline-none dark:border-white/15 dark:hover:bg-white/8"
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>

      {open && (
        <>
          {/* Header'ın altında kalan sayfayı karartan arka plan. */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-full h-dvh bg-black/40"
          />
          <div
            ref={panelRef}
            id={PANEL_ID}
            className="absolute inset-x-0 top-full border-b border-black/10 bg-background shadow-lg dark:border-white/10"
          >
            <nav aria-label="Mobil menü" className="mx-auto max-w-3xl px-4 py-2">
              <ul>
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="focus-visible:ring-foreground/40 block rounded-md px-2 py-3 text-base text-foreground/80 transition-colors hover:bg-black/4 hover:text-foreground focus-visible:ring-2 focus-visible:outline-none dark:hover:bg-white/8"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </>
      )}
    </div>
  );
}
