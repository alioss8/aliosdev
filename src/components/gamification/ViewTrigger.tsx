"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useScore } from "@/components/providers/ScoreProvider";

export function ViewTrigger({
  achievementId,
  children,
}: {
  achievementId: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { unlock } = useScore();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          unlock(achievementId);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [achievementId, unlock]);

  return <div ref={ref}>{children}</div>;
}
