const STORAGE_KEY = "aliosdev-achievements";

export interface StoreSnapshot {
  ids: string[];
  lastUnlockedId: string | null;
}

type Listener = () => void;

let listeners: Listener[] = [];
let snapshot: StoreSnapshot = { ids: [], lastUnlockedId: null };

function loadInitialIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function emit() {
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: Listener) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

export function getSnapshot(): StoreSnapshot {
  return snapshot;
}

export function getServerSnapshot(): StoreSnapshot {
  return { ids: [], lastUnlockedId: null };
}

export function unlockAchievement(id: string) {
  if (snapshot.ids.includes(id)) return;
  const ids = [...snapshot.ids, id];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // localStorage kullanılamıyorsa (gizli mod vb.) sessizce devam et.
  }
  snapshot = { ids, lastUnlockedId: id };
  emit();
}

if (typeof window !== "undefined") {
  snapshot = { ids: loadInitialIds(), lastUnlockedId: null };
  unlockAchievement("welcome");
}
