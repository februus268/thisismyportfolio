import type { CSSProperties, ReactNode } from "react";
import { Flower } from "lucide-react";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useStoredToggle } from "../hooks/useStoredToggle";
import { useTheme } from "../hooks/useTheme";
import EffectToggle from "./EffectToggle";

const fontsUrl = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400..600&family=Plus+Jakarta+Sans:wght@400..700&display=swap";
const petalPath = "M0 0C-7-4-8-13-2-15L0-13L2-15C8-13 7-4 0 0Z";

function TetOnly({ children }: { children: ReactNode }) {
  return useTheme().theme === "tet-minimalist" ? children : null;
}

function Blossom({ x, y, scale = 1, turn = 0 }: { x: number; y: number; scale?: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d={petalPath} />
          <path d="M0-2V-7" transform="rotate(36)" />
          <circle cx="0" cy="-8" r=".7" transform="rotate(36)" fill="currentColor" />
        </g>
      ))}
    </g>
  );
}

/** Fine-line apricot branch, drawn to grow out of a top-right corner. */
export function BlossomBranch({ className = "" }: { className?: string }) {
  return (
    <TetOnly>
      <svg className={`tet-branch ${className}`} viewBox="0 0 320 220" aria-hidden="true" focusable="false">
        <path d="M320 18C282 26 262 48 226 54S164 62 134 88 84 126 40 134" />
        <path d="M262 40C250 22 236 14 214 10M226 54C222 82 206 98 196 128M134 88C112 78 96 76 74 82M196 128C190 142 188 152 190 166" />
        <Blossom x={214} y={10} scale={0.72} turn={20} />
        <Blossom x={226} y={54} scale={1.15} turn={-12} />
        <Blossom x={134} y={88} turn={30} />
        <Blossom x={197} y={126} scale={0.82} turn={8} />
        <circle cx="74" cy="82" r="3.5" />
        <circle cx="40" cy="134" r="3.5" />
        <circle cx="190" cy="169" r="3" />
        <circle cx="170" cy="66" r="2.5" />
        <circle cx="96" cy="117" r="2.5" />
      </svg>
    </TetOnly>
  );
}

/** Two overlapping lì xì envelopes reduced to rectangles, a flap and a coin. */
export function RedEnvelopes() {
  return (
    <TetOnly>
      <svg className="tet-envelopes" viewBox="0 0 84 96" aria-hidden="true" focusable="false">
        <rect x="30" y="7" width="46" height="72" rx="1" transform="rotate(9 53 43)" />
        <g className="tet-envelopes-front">
          <rect x="8" y="16" width="46" height="72" rx="1" />
          <path d="M8 16L31 38L54 16" />
          <circle cx="31" cy="38" r="5" />
        </g>
      </svg>
    </TetOnly>
  );
}

/** Small square seal, used like a signature. */
export function SealStamp() {
  return (
    <TetOnly>
      <span className="tet-seal" aria-hidden="true">Xuân</span>
    </TetOnly>
  );
}

// Fixed values keep the fall sparse and even; negative delays start it already in progress.
const particles = [
  { left: 4, size: 14, duration: 26, delay: -3, petal: true },
  { left: 12, size: 3, duration: 21, delay: -14, petal: false },
  { left: 21, size: 4, duration: 24, delay: -8, petal: false },
  { left: 30, size: 12, duration: 29, delay: -21, petal: true },
  { left: 38, size: 3, duration: 19, delay: -5, petal: false },
  { left: 47, size: 4, duration: 25, delay: -17, petal: false },
  { left: 55, size: 15, duration: 31, delay: -11, petal: true },
  { left: 63, size: 3, duration: 22, delay: -1, petal: false },
  { left: 71, size: 4, duration: 27, delay: -19, petal: false },
  { left: 79, size: 12, duration: 28, delay: -7, petal: true },
  { left: 88, size: 3, duration: 20, delay: -12, petal: false },
  { left: 95, size: 14, duration: 30, delay: -25, petal: true },
];

function FallingPetals() {
  return (
    <div className="tet-fall" aria-hidden="true">
      {particles.map(({ left, size, duration, delay, petal }) => (
        <span
          key={left}
          className={petal ? "tet-petal" : "tet-dust"}
          style={{
            left: `${left}%`,
            width: size,
            height: size,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          } satisfies CSSProperties}
        >
          {petal && <svg viewBox="-9 -16 18 17"><path d={petalPath} /></svg>}
        </span>
      ))}
    </div>
  );
}

/** Page-level Tết layer: fonts, falling petals and their switch. Render it only for the Tết theme. */
export default function TetDecorations() {
  const [falling, toggleFalling] = useStoredToggle("portfolio-petals");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <>
      <link rel="stylesheet" href={fontsUrl} />
      {!reducedMotion && (
        <>
          {falling && <FallingPetals />}
          <EffectToggle label="Petal effect" pressed={falling} onToggle={toggleFalling}>
            <Flower size={19} aria-hidden="true" />
          </EffectToggle>
        </>
      )}
    </>
  );
}
