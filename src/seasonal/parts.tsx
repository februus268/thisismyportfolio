import type { CSSProperties, ReactNode } from "react";

// Building blocks shared by the themes. They are decorative, so all of them are hidden from assistive tech.
const hidden = { "aria-hidden": true, focusable: false } as const;

/** Two ornaments that hang from the header on the left. Draw each in a 64 x 170 box, from the top centre. */
export function Hanging({ large, small }: { large: ReactNode; small: ReactNode }) {
  return (
    <div className="decor-hanging" aria-hidden="true">
      <svg className="decor-hang decor-hang--large" viewBox="0 0 64 170" {...hidden}>{large}</svg>
      <svg className="decor-hang decor-hang--small" viewBox="0 0 64 170" {...hidden}>{small}</svg>
    </div>
  );
}

/** Artwork in a section's top-right corner. Draw it in a 320 x 220 box, from the top-right corner. */
export function Corner({ className = "", children }: { className?: string; children: ReactNode }) {
  return <svg className={`decor-corner ${className}`} viewBox="0 0 320 220" {...hidden}>{children}</svg>;
}

/** Mark on the outer corner of a project preview, mirrored on even cards. Draw it in an 80 x 60 box. */
export function CardMark({ className = "", children }: { className?: string; children: ReactNode }) {
  return <svg className={`decor-card ${className}`} viewBox="0 0 80 60" {...hidden}>{children}</svg>;
}

/** Badge on the logo. Draw it in a 34 x 34 box centred on 0,0. */
export function LogoBadge({ className = "", children }: { className?: string; children: ReactNode }) {
  return <svg className={`decor-logo ${className}`} viewBox="-17 -17 34 34" {...hidden}>{children}</svg>;
}

/** Layer over the night sky of the hero animation. */
export function Sky({ children }: { children: ReactNode }) {
  return <div className="decor-sky" aria-hidden="true">{children}</div>;
}

const starPoints = Array.from({ length: 10 }, (_, index) => {
  const angle = ((index * 36 - 90) * Math.PI) / 180;
  const radius = index % 2 ? 0.382 : 1;
  return `${(radius * Math.cos(angle)).toFixed(3)},${(radius * Math.sin(angle)).toFixed(3)}`;
}).join(" ");

/** Five-pointed star, centred on x,y with radius r. */
export function Star({ x = 0, y = 0, r, className }: { x?: number; y?: number; r: number; className?: string }) {
  return <polygon className={className} points={starPoints} transform={`translate(${x} ${y}) scale(${r})`} />;
}

const rays = Array.from({ length: 14 }, (_, index) => (index * 360) / 14);
const bursts = [
  { left: 24, top: 24, size: 34, delay: 0 },
  { left: 72, top: 20, size: 26, delay: 1.7 },
  { left: 48, top: 14, size: 30, delay: 3.6 },
  { left: 84, top: 40, size: 22, delay: 5.2 },
];

/** Slow fireworks for the Sky layer. Colors repeat across the four bursts. */
export function Fireworks({ colors }: { colors: string[] }) {
  return bursts.map(({ left, top, size, delay }, index) => (
    <svg
      key={left}
      className="decor-burst"
      viewBox="-50 -50 100 100"
      style={{ left: `${left}%`, top: `${top}%`, width: `${size}%`, color: colors[index % colors.length], animationDelay: `${delay}s` }}
      {...hidden}
    >
      {rays.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M0-16V-40" />
          <circle cy="-45" r="1.6" />
          <circle cy="-26" r="1.1" transform="rotate(12.9)" />
        </g>
      ))}
    </svg>
  ));
}

type Particle = { art: ReactNode; size: number; className?: string };

/**
 * Particles that fall down, or rise up, the whole page. Each kind draws in a 20 x 20 box centred on 0,0.
 * Positions come from the index, not from chance, so renders are stable.
 */
export function Particles({ kinds, count = 26, rise = false }: { kinds: Particle[]; count?: number; rise?: boolean }) {
  return (
    <div className={`decor-particles${rise ? " decor-particles--rise" : ""}`} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => {
        const { art, size, className } = kinds[index % kinds.length];
        const side = size + (index % 4) * size * 0.15;
        return (
          <span
            key={index}
            className={className}
            style={{
              left: `${(index * 37) % 100}%`,
              width: side,
              height: side,
              animationDuration: `${15 + (index % 7) * 2}s`,
              animationDelay: `${-((index * 5) % 27)}s`,
            } satisfies CSSProperties}
          >
            <svg viewBox="-10 -10 20 20" {...hidden}>{art}</svg>
          </span>
        );
      })}
    </div>
  );
}
