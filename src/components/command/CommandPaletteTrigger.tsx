"use client";

import { Search } from "lucide-react";
import { togglePalette } from "@/lib/commandPaletteStore";

export function CommandPaletteTrigger() {
  return (
    <button
      type="button"
      onClick={() => togglePalette()}
      aria-label="Komut paletini aç"
      className="focus-visible:ring-foreground/40 flex h-9 w-9 items-center justify-center gap-1.5 rounded-full border border-black/10 text-xs text-foreground/60 transition-colors hover:bg-black/4 focus-visible:ring-2 focus-visible:outline-none md:h-auto md:w-auto md:px-3 md:py-1.5 dark:border-white/15 dark:hover:bg-white/8"
    >
      {/* Mobilde klavye kısayolu anlamsız: sadece ikon, ⌘K yazısı md ve üstünde. */}
      <Search size={16} className="md:size-3.5" />
      <kbd className="hidden font-sans md:inline">⌘K</kbd>
    </button>
  );
}
