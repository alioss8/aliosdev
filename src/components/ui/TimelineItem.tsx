export function TimelineItem({
  title,
  subtitle,
  period,
  bullets,
}: {
  title: string;
  subtitle: string;
  period: string;
  bullets?: string[];
}) {
  return (
    <div className="flex break-inside-avoid flex-col gap-2 border-l-2 border-black/10 pl-5 dark:border-white/15">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-semibold">{title}</h3>
        <span className="text-sm text-foreground/50">{period}</span>
      </div>
      <p className="text-sm text-foreground/70">{subtitle}</p>
      {bullets && bullets.length > 0 && (
        <ul className="mt-1 list-disc space-y-1 pl-4 text-sm text-foreground/70">
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
