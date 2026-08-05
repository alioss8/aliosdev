"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useMounted } from "@/lib/useMounted";
import { useScore } from "@/components/providers/ScoreProvider";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { unlock } = useScore();
  const mounted = useMounted();

  if (!mounted) {
    return <div className="h-9 w-9" aria-hidden />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => {
        setTheme(isDark ? "light" : "dark");
        unlock("theme-toggle");
      }}
      aria-label={isDark ? "Açık temaya geç" : "Koyu temaya geç"}
      className="focus-visible:ring-foreground/40 flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-foreground transition-colors hover:bg-black/4 focus-visible:ring-2 focus-visible:outline-none dark:border-white/15 dark:hover:bg-white/8"
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
