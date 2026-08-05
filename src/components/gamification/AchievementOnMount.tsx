"use client";

import { useEffect } from "react";
import { useScore } from "@/components/providers/ScoreProvider";

export function AchievementOnMount({ id }: { id: string }) {
  const { unlock } = useScore();

  useEffect(() => {
    unlock(id);
  }, [id, unlock]);

  return null;
}
