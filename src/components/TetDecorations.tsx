import type { CSSProperties, ReactNode } from "react";
import { Flower } from "lucide-react";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useStoredToggle } from "../hooks/useStoredToggle";
import { useTheme } from "../hooks/useTheme";
import EffectToggle from "./EffectToggle";

// Every motif is decorative and wordless, so it suits any page language.

type FlowerKind = "apricot" | "peach";
type Spot = { x: number; y: number; scale?: number; turn?: number };

const petalPath = "M0 1C-8-2-9-13-3-15Q0-16 0-14Q0-16 3-15C9-13 8-2 0 1Z";

function TetOnly({ children }: { children: ReactNode }) {
  return useTheme().theme === "tet-minimalist" ? children : null;
}

function Blossom({ x, y, scale = 1, turn = 0 }: Spot) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <path key={angle} className="tet-petal-shape" d={petalPath} transform={`rotate(${angle})`} />
      ))}
      {[36, 108, 180, 252, 324].map((angle) => (
        <g key={angle} className="tet-stamen" transform={`rotate(${angle})`}>
          <path d="M0 0V-6" />
          <circle cy="-7" r="1" />
        </g>
      ))}
      <circle className="tet-flower-heart" r="2" />
    </g>
  );
}

function HangingEnvelope({ x, y, length }: { x: number; y: number; length: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="tet-swing">
        <path className="tet-string" d={`M0 0V${length}`} />
        <g transform={`translate(-10 ${length})`}>
          <rect className="tet-red" width="20" height="30" rx="2" />
          <path className="tet-gold-line" d="M0 2L10 12L20 2" />
          <circle className="tet-gold" cx="10" cy="13" r="3.4" />
        </g>
      </g>
    </g>
  );
}

const branchFlowers: Spot[] = [
  { x: 292, y: 30, scale: 0.8, turn: 10 },
  { x: 258, y: 46, scale: 1.15, turn: -12 },
  { x: 214, y: 14, scale: 0.85, turn: 20 },
  { x: 222, y: 60, scale: 0.75, turn: 40 },
  { x: 176, y: 66, scale: 1.1, turn: 5 },
  { x: 134, y: 92, scale: 0.95, turn: 30 },
  { x: 82, y: 80, scale: 0.7, turn: 15 },
  { x: 199, y: 122, scale: 0.9, turn: 8 },
  { x: 60, y: 128, scale: 0.75, turn: -8 },
];
const branchBuds = [[238, 28], [154, 76], [104, 110], [40, 134], [188, 154], [66, 74], [198, 6]];
const branchLeaves = [[272, 40, 150], [240, 54, 200], [156, 78, 160], [116, 104, 200], [208, 100, 120], [84, 121, 170]];

/** Flowering branch that grows out of a top-right corner, with lì xì envelopes hanging from it. */
export function BlossomBranch({ flower, className = "" }: { flower: FlowerKind; className?: string }) {
  return (
    <TetOnly>
      <svg className={`tet-branch tet-${flower} ${className}`} viewBox="0 0 320 220" aria-hidden="true" focusable="false">
        <HangingEnvelope x={150} y={80} length={46} />
        <HangingEnvelope x={246} y={52} length={84} />
        <g className="tet-wood">
          <path strokeWidth="5" d="M322 14C290 22 270 44 232 54" />
          <path strokeWidth="3.6" d="M232 54C200 62 166 62 134 90" />
          <path strokeWidth="2.4" d="M134 90C108 112 80 126 38 134M262 42C250 22 226 16 196 6M226 56C222 84 206 100 188 156M134 90C112 78 90 76 64 74" />
        </g>
        {branchLeaves.map(([x, y, turn]) => (
          <path key={x} className="tet-leaf" d="M0 0C4-5 11-5 15 0C11 4 4 4 0 0Z" transform={`translate(${x} ${y}) rotate(${turn})`} />
        ))}
        {branchBuds.map(([x, y]) => <circle key={x} className="tet-petal-shape" cx={x} cy={y} r="4" />)}
        {branchFlowers.map((spot) => <Blossom key={spot.x} {...spot} />)}
      </svg>
    </TetOnly>
  );
}

/** A few blossoms for the corner of a card or the logo. */
export function BlossomSprig({ flower, className = "" }: { flower: FlowerKind; className?: string }) {
  return (
    <TetOnly>
      <svg className={`tet-sprig tet-${flower} ${className}`} viewBox="0 0 80 60" aria-hidden="true" focusable="false">
        <path className="tet-wood" strokeWidth="2.4" d="M4 50C18 30 40 20 76 16" />
        <path className="tet-leaf" d="M0 0C4-5 11-5 15 0C11 4 4 4 0 0Z" transform="translate(50 20) rotate(40)" />
        <circle className="tet-petal-shape" cx="75" cy="16" r="3.6" />
        <circle className="tet-petal-shape" cx="6" cy="49" r="3.6" />
        <Blossom x={24} y={29} scale={1.2} />
        <Blossom x={51} y={19} scale={0.85} turn={25} />
      </svg>
    </TetOnly>
  );
}

export function LogoBlossom() {
  return (
    <TetOnly>
      <svg className="tet-logo tet-apricot" viewBox="-17 -17 34 34" aria-hidden="true" focusable="false">
        <Blossom x={0} y={0} />
      </svg>
    </TetOnly>
  );
}

function Lantern({ className }: { className: string }) {
  return (
    <svg className={`tet-lantern ${className}`} viewBox="0 0 64 170" aria-hidden="true" focusable="false">
      <path className="tet-string" d="M32 0V48" />
      <ellipse className="tet-red" cx="32" cy="78" rx="29" ry="25" />
      <path className="tet-gold-line" d="M32 53V103M32 53C12 60 12 96 32 103M32 53C52 60 52 96 32 103" />
      <rect className="tet-gold" x="21" y="48" width="22" height="7" rx="1.5" />
      <rect className="tet-gold" x="21" y="101" width="22" height="7" rx="1.5" />
      <path className="tet-tassel" d="M26 108V142M32 108V152M38 108V142" />
      <circle className="tet-gold" cx="32" cy="115" r="4" />
    </svg>
  );
}

export function Lanterns() {
  return (
    <TetOnly>
      <div className="tet-lanterns" aria-hidden="true">
        <Lantern className="tet-lantern--large" />
        <Lantern className="tet-lantern--small" />
      </div>
    </TetOnly>
  );
}

const rays = Array.from({ length: 14 }, (_, index) => (index * 360) / 14);
const bursts = [
  { left: 24, top: 24, size: 34, delay: 0, color: "#ffd15c" },
  { left: 72, top: 20, size: 26, delay: 1.7, color: "#ff8f8f" },
  { left: 48, top: 14, size: 30, delay: 3.6, color: "#ffc2d4" },
  { left: 84, top: 40, size: 22, delay: 5.2, color: "#ffe9a8" },
];

/** Slow fireworks for the night sky of the hero animation. */
export function Fireworks() {
  return (
    <TetOnly>
      <div className="tet-fireworks" aria-hidden="true">
        {bursts.map(({ left, top, size, delay, color }) => (
          <svg
            key={left}
            viewBox="-50 -50 100 100"
            style={{ left: `${left}%`, top: `${top}%`, width: `${size}%`, color, animationDelay: `${delay}s` }}
          >
            {rays.map((angle) => (
              <g key={angle} transform={`rotate(${angle})`}>
                <path d="M0-16V-40" />
                <circle cy="-45" r="1.6" />
                <circle cy="-26" r="1.1" transform="rotate(12.9)" />
              </g>
            ))}
          </svg>
        ))}
      </div>
    </TetOnly>
  );
}

// Spread by index rather than at random, so renders are stable. Negative delays start the fall in progress.
const particles = Array.from({ length: 26 }, (_, index) => ({
  kind: (["apricot", "peach", "dust"] as const)[index % 3],
  left: (index * 37) % 100,
  size: index % 3 === 2 ? 4 : 13 + (index % 4) * 2,
  duration: 15 + (index % 7) * 2,
  delay: -((index * 5) % 27),
}));

function FallingPetals() {
  return (
    <div className="tet-fall" aria-hidden="true">
      {particles.map(({ kind, left, size, duration, delay }) => (
        <span
          key={left}
          className={`tet-${kind}`}
          style={{
            left: `${left}%`,
            width: size,
            height: size,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          } satisfies CSSProperties}
        >
          {kind !== "dust" && <svg viewBox="-9 -17 18 19"><path className="tet-petal-shape" d={petalPath} /></svg>}
        </span>
      ))}
    </div>
  );
}

/** Falling petals and the button that stops all Tết motion. Render it only for the Tết theme. */
export default function TetDecorations() {
  const [moving, toggleMoving] = useStoredToggle("portfolio-petals");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  if (reducedMotion) return null;

  return (
    <>
      {moving && <FallingPetals />}
      <EffectToggle label="Lunar New Year effects" pressed={moving} onToggle={toggleMoving}>
        <Flower size={19} aria-hidden="true" />
      </EffectToggle>
    </>
  );
}
