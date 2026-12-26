import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { useMediaQuery } from "./useMediaQuery";

// The inline script in index.html applies the same keys and values before first paint.
const themeKey = "portfolio-site-theme";
const modeKey = "portfolio-theme";

const themes = ["default", "christmas", "tet-minimalist"] as const;
const modes = ["system", "light", "dark"] as const;

export type Theme = (typeof themes)[number];
export type ColorMode = (typeof modes)[number];

const root = document.documentElement;
const parseTheme = (value?: string | null): Theme => themes.find((theme) => theme === value) ?? "default";
const parseMode = (value?: string | null): ColorMode => modes.find((mode) => mode === value) ?? "system";

// One store for the whole page, so every component that reads the theme changes together.
let state = { theme: parseTheme(root.dataset.theme), mode: parseMode(root.dataset.mode) };
const listeners = new Set<() => void>();

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

function update(next: Partial<typeof state>) {
  state = { ...state, ...next };
  root.dataset.theme = state.theme;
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
  if (key === themeKey && newValue) update({ theme: parseTheme(newValue) });
  if (key === modeKey || key === null) update({ mode: parseMode(newValue) });
});

function setTheme(theme: Theme) {
  store(themeKey, theme);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !document.startViewTransition) {
    update({ theme });
    return;
  }
  // The browser cross-fades between two snapshots, so React must finish inside the callback.
  const transition = document.startViewTransition(() => flushSync(() => update({ theme })));
  // A skipped animation (for example, in a hidden tab) still applies the theme.
  transition.ready.catch(() => {});
}

function setMode(mode: ColorMode) {
  store(modeKey, mode);
  update({ mode });
}

export function useTheme() {
  const { theme, mode } = useSyncExternalStore(subscribe, () => state);
  const systemDark = useMediaQuery("(prefers-color-scheme: dark)");
  const dark = mode === "system" ? systemDark : mode === "dark";
  return { theme, mode, dark, setTheme, setMode };
}
