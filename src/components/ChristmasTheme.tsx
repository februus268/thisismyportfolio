import { lazy, Suspense, useEffect, useState, useSyncExternalStore } from "react";
import { Snowflake } from "lucide-react";

// Snow is decorative, so a failed download must not take the page down with it.
const Snowfall = lazy(() => import("react-snowfall").catch(() => ({ default: () => null })));

const snowKey = "portfolio-snow";
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

// Constant references keep the canvas from being reconfigured on every render.
const snowStyle = { position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 50, pointerEvents: "none" } as const;
const flakeRadius: [number, number] = [0.8, 3];
const flakeSpeed: [number, number] = [0.4, 1.3];
const flakeWind: [number, number] = [-0.4, 0.8];

function subscribeToReducedMotion(notify: () => void) {
  reducedMotionQuery.addEventListener("change", notify);
  return () => reducedMotionQuery.removeEventListener("change", notify);
}

// The active theme is data-theme when chosen in the navbar, otherwise the device setting.
function subscribeToTheme(notify: () => void) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  darkQuery.addEventListener("change", notify);
  return () => {
    observer.disconnect();
    darkQuery.removeEventListener("change", notify);
  };
}

function isDarkTheme() {
  const { theme } = document.documentElement.dataset;
  return theme ? theme === "dark" : darkQuery.matches;
}

function readSnowPreference() {
  try {
    return localStorage.getItem(snowKey) !== "off";
  } catch {
    return true;
  }
}

export default function ChristmasTheme() {
  const [snowing, setSnowing] = useState(readSnowPreference);
  const reducedMotion = useSyncExternalStore(subscribeToReducedMotion, () => reducedMotionQuery.matches);
  const dark = useSyncExternalStore(subscribeToTheme, isDarkTheme);

  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === snowKey || event.key === null) setSnowing(event.newValue !== "off");
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  if (reducedMotion) return null;

  function toggleSnow() {
    const next = !snowing;
    setSnowing(next);
    try {
      localStorage.setItem(snowKey, next ? "on" : "off");
    } catch {
      // The current tab still works when browser storage is unavailable.
    }
  }

  return (
    <>
      {snowing && (
        <Suspense fallback={null}>
          <Snowfall
            snowflakeCount={60}
            color={dark ? "rgba(255, 255, 255, 0.65)" : "rgba(108, 137, 168, 0.5)"}
            radius={flakeRadius}
            speed={flakeSpeed}
            wind={flakeWind}
            style={snowStyle}
          />
        </Suspense>
      )}
      <button
        type="button"
        className="snow-toggle"
        aria-label="Snow effect"
        aria-pressed={snowing}
        title={snowing ? "Turn snow off" : "Turn snow on"}
        onClick={toggleSnow}
      >
        <Snowflake size={19} aria-hidden="true" />
      </button>
    </>
  );
}
