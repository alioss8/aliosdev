type Listener = () => void;

export interface PaletteSnapshot {
  open: boolean;
  /** Her açılışta artan sayaç — palet içeriğini "key" ile taze mount etmek için. */
  session: number;
}

let listeners: Listener[] = [];
let snapshot: PaletteSnapshot = { open: false, session: 0 };

export function subscribe(listener: Listener) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

export function getSnapshot(): PaletteSnapshot {
  return snapshot;
}

export function getServerSnapshot(): PaletteSnapshot {
  return { open: false, session: 0 };
}

export function setPaletteOpen(value: boolean) {
  snapshot = value
    ? { open: true, session: snapshot.session + 1 }
    : { open: false, session: snapshot.session };
  listeners.forEach((listener) => listener());
}

export function togglePalette() {
  setPaletteOpen(!snapshot.open);
}
