"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { useScore } from "@/components/providers/ScoreProvider";
import { achievements } from "@/lib/achievements";

export function ScoreBadge() {
  const { score, total, unlockedIds } = useScore();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-2 print:hidden">
      {open && (
        <div
          role="region"
          aria-label="Keşif rozetleri"
          className="w-72 rounded-2xl border border-black/10 bg-background p-4 shadow-lg dark:border-white/15"
        >
          <p className="text-sm font-semibold">Keşif Rozetleri</p>
          <ul className="mt-3 flex flex-col gap-2">
            {achievements.map((achievement) => {
              const done = unlockedIds.has(achievement.id);
              return (
                <li
                  key={achievement.id}
                  className={`flex items-center justify-between gap-3 text-sm ${
                    done ? "text-foreground" : "text-foreground/40"
                  }`}
                >
                  <span>
                    {done ? "✓" : "○"} {achievement.label}
                  </span>
                  <span className="shrink-0">{achievement.points}p</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="focus-visible:ring-foreground/40 flex items-center gap-2 rounded-full border border-black/10 bg-background px-4 py-2 text-sm font-medium shadow-lg transition-colors hover:bg-black/4 focus-visible:ring-2 focus-visible:outline-none dark:border-white/15 dark:hover:bg-white/8"
      >
        <Star size={16} className={score > 0 ? "fill-current" : undefined} />
        {score} / {total}
      </button>
    </div>
  );
}
