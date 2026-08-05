export function SkillBadge({ name }: { name: string }) {
  return (
    <span className="rounded-full border border-black/10 px-3 py-1 text-sm text-foreground/80 dark:border-white/15">
      {name}
    </span>
  );
}
