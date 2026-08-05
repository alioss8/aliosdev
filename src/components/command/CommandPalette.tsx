"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Search } from "lucide-react";
import { useScore } from "@/components/providers/ScoreProvider";
import {
  getServerSnapshot,
  getSnapshot,
  setPaletteOpen,
  subscribe,
  togglePalette,
} from "@/lib/commandPaletteStore";

interface CommandContext {
  router: ReturnType<typeof useRouter>;
  setTheme: (theme: string) => void;
  resolvedTheme: string | undefined;
  unlock: (id: string) => void;
}

interface Command {
  id: string;
  label: string;
  group: string;
  action: (ctx: CommandContext) => void;
}

const commands: Command[] = [
  { id: "home", label: "Ana Sayfa", group: "Git", action: ({ router }) => router.push("/") },
  { id: "about", label: "Hakkımda", group: "Git", action: ({ router }) => router.push("/#about") },
  { id: "skills", label: "Yetenekler", group: "Git", action: ({ router }) => router.push("/#skills") },
  { id: "projects", label: "Projeler", group: "Git", action: ({ router }) => router.push("/projects") },
  { id: "cv", label: "CV", group: "Git", action: ({ router }) => router.push("/cv") },
  { id: "blog", label: "Blog", group: "Git", action: ({ router }) => router.push("/blog") },
  { id: "contact", label: "İletişim", group: "Git", action: ({ router }) => router.push("/#contact") },
  {
    id: "theme",
    label: "Temayı Değiştir",
    group: "Eylem",
    action: ({ setTheme, resolvedTheme, unlock }) => {
      setTheme(resolvedTheme === "dark" ? "light" : "dark");
      unlock("theme-toggle");
    },
  },
  {
    id: "github",
    label: "GitHub Profilim",
    group: "Bağlantı",
    action: () =>
      window.open("https://github.com/alioss8", "_blank", "noopener,noreferrer"),
  },
  {
    id: "linkedin",
    label: "LinkedIn Profilim",
    group: "Bağlantı",
    action: () =>
      window.open(
        "https://www.linkedin.com/in/aliosmanilik8",
        "_blank",
        "noopener,noreferrer",
      ),
  },
];

export function CommandPalette() {
  const { open, session } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        togglePalette();
      } else if (event.key === "Escape") {
        setPaletteOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (!open) return null;

  return <CommandPaletteDialog key={session} />;
}

function CommandPaletteDialog() {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();
  const { unlock } = useScore();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const runCommand = useCallback(
    (command: Command) => {
      command.action({ router, setTheme, resolvedTheme, unlock });
      setPaletteOpen(false);
    },
    [router, setTheme, resolvedTheme, unlock],
  );

  const filtered = commands.filter((command) =>
    command.label.toLocaleLowerCase("tr").includes(query.toLocaleLowerCase("tr")),
  );

  return (
    <div
      role="presentation"
      className="fixed inset-0 z-70 flex items-start justify-center bg-black/40 px-4 pt-[15vh] backdrop-blur-sm print:hidden"
      onClick={() => setPaletteOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Komut paleti"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-black/10 bg-background shadow-2xl dark:border-white/15"
      >
        <div className="flex items-center gap-3 border-b border-black/10 px-4 py-3 dark:border-white/15">
          <Search size={16} className="text-foreground/50" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Sayfa ara, eylem çalıştır..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-foreground/40"
          />
          <kbd className="rounded border border-black/10 px-1.5 py-0.5 text-xs text-foreground/40 dark:border-white/15">
            esc
          </kbd>
        </div>
        <ul className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-foreground/50">
              Sonuç bulunamadı.
            </li>
          )}
          {filtered.map((command) => (
            <li key={command.id}>
              <button
                type="button"
                onClick={() => runCommand(command)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-black/4 dark:hover:bg-white/8"
              >
                <span>{command.label}</span>
                <span className="text-xs text-foreground/40">
                  {command.group}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
