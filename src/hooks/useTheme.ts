import { useSyncExternalStore } from "react";
import { useMediaQuery } from "./useMediaQuery";

const modeKey = "portfolio-theme";
const themes = ["default", "christmas", "tet-minimalist"] as const;
const modes = ["system", "light", "dark"] as const;

export type ColorMode = (typeof modes)[number];

const root = document.documentElement;
const parseMode = (value?: string | null): ColorMode => modes.find((mode) => mode === value) ?? "system";

// The inline script in index.html picks the theme from today's date before first paint.
const theme = themes.find((name) => name === root.dataset.theme) ?? "default";

// One store for the whole page, so every component that reads the color mode changes together.
let currentMode = parseMode(root.dataset.mode);
const listeners = new Set<() => void>();

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

function applyMode(mode: ColorMode) {
  currentMode = mode;
  if (mode === "system") delete root.dataset.mode;
  else root.dataset.mode = mode;
  for (const notify of listeners) notify();
}

window.addEventListener("storage", ({ key, newValue }) => {
  if (key === modeKey || key === null) applyMode(parseMode(newValue));
});

function setMode(mode: ColorMode) {
  applyMode(mode);
  try {
    localStorage.setItem(modeKey, mode);
  } catch {
    // The current tab still works when browser storage is unavailable.
  }
}

export function useTheme() {
  const mode = useSyncExternalStore(subscribe, () => currentMode);
  const systemDark = useMediaQuery("(prefers-color-scheme: dark)");
  const dark = mode === "system" ? systemDark : mode === "dark";
  return { theme, mode, dark, setMode };
}
