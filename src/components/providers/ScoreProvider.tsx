"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import { achievements, totalPoints } from "@/lib/achievements";
import {
  getServerSnapshot,
  getSnapshot,
  subscribe,
  unlockAchievement,
} from "@/lib/achievementStore";

interface ScoreContextValue {
  unlockedIds: Set<string>;
  score: number;
  total: number;
  lastUnlockedId: string | null;
  unlock: (id: string) => void;
}

const ScoreContext = createContext<ScoreContextValue | null>(null);

export function ScoreProvider({ children }: { children: ReactNode }) {
  const { ids, lastUnlockedId } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const unlockedIds = new Set(ids);
  const score = achievements
    .filter((a) => unlockedIds.has(a.id))
    .reduce((sum, a) => sum + a.points, 0);

  return (
    <ScoreContext.Provider
      value={{
        unlockedIds,
        score,
        total: totalPoints,
        lastUnlockedId,
        unlock: unlockAchievement,
      }}
    >
      {children}
    </ScoreContext.Provider>
  );
}

export function useScore() {
  const ctx = useContext(ScoreContext);
  if (!ctx) throw new Error("useScore must be used within ScoreProvider");
  return ctx;
}
