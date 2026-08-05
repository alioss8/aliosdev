export function Starfield() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden text-foreground/80 print:hidden"
    >
      <div className="stars-layer-sm absolute inset-0" />
      <div className="stars-layer-lg absolute inset-0" />
    </div>
  );
}
