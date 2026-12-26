import { useEffect, useState } from "react";

function readToggle(key: string) {
  try {
    return localStorage.getItem(key) !== "off";
  } catch {
    return true;
  }
}

/** An on/off preference that defaults to on, persists and stays in sync across tabs. */
export function useStoredToggle(key: string) {
  const [enabled, setEnabled] = useState(() => readToggle(key));

  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === key || event.key === null) setEnabled(event.newValue !== "off");
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [key]);

  function toggle() {
    const next = !enabled;
    setEnabled(next);
    try {
      localStorage.setItem(key, next ? "on" : "off");
    } catch {
      // The current tab still works when browser storage is unavailable.
    }
  }

  return [enabled, toggle] as const;
}
