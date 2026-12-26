import type { ReactNode } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useStoredToggle } from "../hooks/useStoredToggle";

type Props = { label: string; icon: ReactNode; children: ReactNode };

/**
 * Page-wide moving effects plus the button that stops them. seasonal.css also reads the button's state
 * to stop the decorations that swing or burst. Nothing renders when the device asks for reduced motion.
 */
export default function Effects({ label, icon, children }: Props) {
  const [moving, toggleMoving] = useStoredToggle("portfolio-effects");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  if (reducedMotion) return null;

  return (
    <>
      {moving && children}
      <button
        type="button"
        className="effect-toggle"
        aria-label={label}
        aria-pressed={moving}
        title={`${label}: ${moving ? "on" : "off"}`}
        onClick={toggleMoving}
      >
        {icon}
      </button>
    </>
  );
}
