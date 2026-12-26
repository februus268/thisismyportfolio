import { lazy, Suspense } from "react";
import { Snowflake } from "lucide-react";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useStoredToggle } from "../hooks/useStoredToggle";
import { useTheme } from "../hooks/useTheme";
import EffectToggle from "./EffectToggle";

// Snow is decorative, so a failed download must not take the page down with it.
const Snowfall = lazy(() => import("react-snowfall").catch(() => ({ default: () => null })));

// Constant references keep the canvas from being reconfigured on every render.
const snowStyle = { position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 50, pointerEvents: "none" } as const;
const flakeRadius: [number, number] = [0.8, 3];
const flakeSpeed: [number, number] = [0.4, 1.3];
const flakeWind: [number, number] = [-0.4, 0.8];

export default function ChristmasTheme() {
  const { dark } = useTheme();
  const [snowing, toggleSnow] = useStoredToggle("portfolio-snow");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  if (reducedMotion) return null;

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
      <EffectToggle label="Snow effect" pressed={snowing} onToggle={toggleSnow}>
        <Snowflake size={19} aria-hidden="true" />
      </EffectToggle>
    </>
  );
}
