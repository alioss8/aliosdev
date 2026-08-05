"use client";

import { achievements } from "@/lib/achievements";
import { useScore } from "@/components/providers/ScoreProvider";

export function AchievementToast() {
  const { lastUnlockedId } = useScore();

  if (!lastUnlockedId) return null;

  const achievement = achievements.find((a) => a.id === lastUnlockedId);
  if (!achievement) return null;

  return (
    <div
      key={lastUnlockedId}
      className="toast-pop pointer-events-none fixed top-4 left-1/2 z-50 print:hidden"
    >
      <div className="rounded-full border border-black/10 bg-background px-4 py-2 text-sm font-medium shadow-lg dark:border-white/15">
        +{achievement.points} puan — {achievement.label}
      </div>
    </div>
  );
}
