import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { useMediaQuery } from "./useMediaQuery";

// The inline script in index.html applies the same keys and values before first paint. It also sets
// data-season, the theme that "auto" stands for today.
const themeKey = "portfolio-site-theme";
const modeKey = "portfolio-theme";

const themes = ["default", "christmas", "tet-minimalist"] as const;
const modes = ["system", "light", "dark"] as const;

export type Theme = (typeof themes)[number];
export type ThemeChoice = Theme | "auto";
export type ColorMode = (typeof modes)[number];

const root = document.documentElement;
const parseTheme = (value?: string | null): Theme => themes.find((theme) => theme === value) ?? "default";
const parseChoice = (value?: string | null): ThemeChoice => themes.find((theme) => theme === value) ?? "auto";
const parseMode = (value?: string | null): ColorMode => modes.find((mode) => mode === value) ?? "system";

function readChoice() {
  try {
    return parseChoice(localStorage.getItem(themeKey));
  } catch {
    return "auto";
  }
}

// One store for the whole page, so every component that reads the theme changes together.
let state = { choice: readChoice(), mode: parseMode(root.dataset.mode) };
const listeners = new Set<() => void>();

const resolveTheme = (choice: ThemeChoice) => (choice === "auto" ? parseTheme(root.dataset.season) : choice);

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

function update(next: Partial<typeof state>) {
  state = { ...state, ...next };
  root.dataset.theme = resolveTheme(state.choice);
  if (state.mode === "system") delete root.dataset.mode;
  else root.dataset.mode = state.mode;
  for (const notify of listeners) notify();
}

function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The current tab still works when browser storage is unavailable.
  }
}

window.addEventListener("storage", ({ key, newValue }) => {
  if (key === themeKey || key === null) update({ choice: parseChoice(newValue) });
  if (key === modeKey || key === null) update({ mode: parseMode(newValue) });
});

function setTheme(choice: ThemeChoice) {
  store(themeKey, choice);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !document.startViewTransition) {
    update({ choice });
    return;
  }
  // The browser cross-fades between two snapshots, so React must finish inside the callback.
  const transition = document.startViewTransition(() => flushSync(() => update({ choice })));
  // A skipped animation (for example, in a hidden tab) still applies the theme.
  transition.ready.catch(() => {});
}

function setMode(mode: ColorMode) {
  store(modeKey, mode);
  update({ mode });
}

export function useTheme() {
  const { choice, mode } = useSyncExternalStore(subscribe, () => state);
  const systemDark = useMediaQuery("(prefers-color-scheme: dark)");
  const dark = mode === "system" ? systemDark : mode === "dark";
  return { theme: resolveTheme(choice), choice, mode, dark, setTheme, setMode };
}
