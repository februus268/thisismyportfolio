import type { ReactNode } from "react";

type Props = { label: string; pressed: boolean; onToggle: () => void; children: ReactNode };

/** Floating button that turns a theme's falling effect on or off. */
export default function EffectToggle({ label, pressed, onToggle, children }: Props) {
  return (
    <button
      type="button"
      className="effect-toggle"
      aria-label={label}
      aria-pressed={pressed}
      title={`${label}: ${pressed ? "on" : "off"}`}
      onClick={onToggle}
    >
      {children}
    </button>
  );
}
