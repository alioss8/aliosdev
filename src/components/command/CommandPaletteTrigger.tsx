"use client";

import { Search } from "lucide-react";
import { togglePalette } from "@/lib/commandPaletteStore";

export function CommandPaletteTrigger() {
  return (
    <button
      type="button"
      onClick={() => togglePalette()}
      aria-label="Komut paletini aç"
      className="focus-visible:ring-foreground/40 flex items-center gap-1.5 rounded-full border border-black/10 px-3 py-1.5 text-xs text-foreground/60 transition-colors hover:bg-black/4 focus-visible:ring-2 focus-visible:outline-none dark:border-white/15 dark:hover:bg-white/8"
    >
      <Search size={14} />
      <kbd className="font-sans">⌘K</kbd>
    </button>
  );
}
