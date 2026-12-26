import { Ghost as GhostIcon } from "lucide-react";
import type { SeasonalTheme } from "../../seasonal/Decoration";
import Effects from "../../seasonal/Effects";
import { CardMark, Corner, Hanging, LogoBadge, Particles, Sky } from "../../seasonal/parts";
import { robot } from "./robot";
import "./halloween.css";

const batPath = "M0-1L1.2-4L2.2-2C4-6 8-6 10-3C8-3 7-1 7 1C5-1 4 0 3 2C2 1 1 2 0 4C-1 2-2 1-3 2C-4 0-5-1-7 1C-7-1-8-3-10-3C-8-6-4-6-2.2-2L-1.2-4Z";

function Bat({ x = 0, y = 0, scale = 1, turn = 0, className = "hw-bat" }: { x?: number; y?: number; scale?: number; turn?: number; className?: string }) {
  return <path className={className} d={batPath} transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`} />;
}

/** Jack-o'-lantern in a 20 x 20 box. */
function Pumpkin({ x = 0, y = 0, scale = 1, lit = false }: { x?: number; y?: number; scale?: number; lit?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path className="hw-stem" d="M-1.2-6C-1-9 0-10 2.5-10L2.8-8.5C1.5-8 1.4-7 1.4-6Z" />
      <ellipse className="hw-pumpkin" cx="-5" cy="1" rx="4.8" ry="6.2" />
      <ellipse className="hw-pumpkin" cx="5" cy="1" rx="4.8" ry="6.2" />
      <ellipse className="hw-pumpkin" cy="1" rx="4.8" ry="7" />
      <path className={`hw-face${lit ? " hw-face--lit" : ""}`} d="M-5.5 0L-3.5-3.5L-1.5 0ZM5.5 0L3.5-3.5L1.5 0ZM-6 2C-4 3 4 3 6 2C5 5 3 6 1.5 6.2V5H-.5V6.3C-3 6-5 5-6 2Z" />
    </g>
  );
}

function Ghost({ x, y, scale = 1, turn = 0 }: { x: number; y: number; scale?: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`}>
      <path className="hw-ghost" d="M-20 30V-4C-20-20-11-28 0-28S20-20 20-4V30L13 23L7 30L0 23L-7 30L-13 23ZM-20 2C-27 0-30 4-31 9C-27 10-23 11-20 10M20 2C27 0 30 4 31 9C27 10 23 11 20 10" />
      <ellipse className="hw-dark" cx="-7" cy="-8" rx="3" ry="4.5" />
      <ellipse className="hw-dark" cx="7" cy="-8" rx="3" ry="4.5" />
      <ellipse className="hw-dark" cy="3" rx="3.5" ry="4.5" />
    </g>
  );
}

function Spider() {
  return (
    <>
      <path className="hw-leg" d="M25 92L14 84L9 92M25 96L11 95L6 105M25 100L13 105L10 116M39 92L50 84L55 92M39 96L53 95L58 105M39 100L51 105L54 116" />
      <circle className="hw-spider" cx="32" cy="88" r="7" />
      <ellipse className="hw-spider" cx="32" cy="102" rx="11" ry="12" />
      <circle cx="29.5" cy="87" r="1.6" fill="#ffd45c" />
      <circle cx="34.5" cy="87" r="1.6" fill="#ffd45c" />
    </>
  );
}

// Threads run from the corner; each ring sags between them.
const threads = [180, 162, 143, 124, 106, 90].map((angle) => (angle * Math.PI) / 180);
const point = (angle: number, radius: number) => `${(320 + radius * Math.cos(angle)).toFixed(1)} ${(radius * Math.sin(angle)).toFixed(1)}`;
const webPath = [
  ...threads.map((angle) => `M320 0L${point(angle, 168)}`),
  ...[34, 64, 96, 130, 160].map((radius) =>
    threads.slice(1).reduce(
      (path, angle, index) => `${path}Q${point((angle + threads[index]) / 2, radius * 0.86)} ${point(angle, radius)}`,
      `M${point(threads[0], radius)}`,
    ),
  ),
].join("");

function WebAndBats() {
  return (
    <Corner>
      <path className="hw-web" d={webPath} />
      <Bat x={118} y={54} scale={2.4} turn={-10} />
      <Bat x={156} y={112} scale={1.6} turn={8} />
      <Bat x={76} y={98} scale={1.3} turn={-16} />
      <g transform="translate(222 62)">
        <g className="decor-swing">
          <path className="hw-web" d="M0 0V58" />
          <g transform="translate(-19.2 6) scale(.6)"><Spider /></g>
        </g>
      </g>
    </Corner>
  );
}

function Ghosts() {
  return (
    <Corner>
      <Ghost x={250} y={76} scale={1.35} turn={6} />
      <Ghost x={176} y={96} scale={0.85} turn={-8} />
      <Pumpkin x={214} y={126} scale={2.2} lit />
      <Pumpkin x={296} y={128} scale={1.6} lit />
      <Bat x={186} y={34} scale={2} turn={-8} />
      <Bat x={140} y={58} scale={1.3} turn={12} />
    </Corner>
  );
}

const hangingPumpkin = (
  <>
    <path className="decor-string" d="M32 0V72" />
    <Pumpkin x={34} y={96} scale={3.1} lit />
  </>
);
const hangingSpider = (
  <>
    <path className="hw-web" d="M32 0V82" />
    <Spider />
  </>
);

const skyBats = [
  { left: 10, top: 14, size: 15 },
  { left: 32, top: 8, size: 9 },
  { left: 44, top: 26, size: 11 },
  { left: 70, top: 12, size: 13 },
];

export default {
  robot,
  Logo: () => <LogoBadge><Pumpkin scale={1.55} /></LogoBadge>,
  Hero: () => (
    <>
      <Hanging large={hangingPumpkin} small={hangingSpider} />
      <WebAndBats />
    </>
  ),
  Sky: () => (
    <Sky>
      {skyBats.map(({ left, top, size }, index) => (
        <svg
          key={left}
          className={`decor-swing${index % 2 ? " decor-swing--late" : ""}`}
          viewBox="-10 -6 20 12"
          style={{ left: `${left}%`, top: `${top}%`, width: `${size}%` }}
        >
          <Bat className="hw-sky-bat" />
        </svg>
      ))}
    </Sky>
  ),
  Card: ({ index }) => (
    <CardMark>
      {index % 2 ? <Ghost x={42} y={28} scale={0.85} turn={-6} /> : <Pumpkin x={40} y={30} scale={2.5} />}
      <Bat x={70} y={10} scale={0.9} turn={12} />
      <Bat x={12} y={18} scale={0.7} turn={-14} />
    </CardMark>
  ),
  Contact: Ghosts,
  Page: () => (
    <Effects label="Halloween effects" icon={<GhostIcon size={19} aria-hidden="true" />}>
      <Particles
        count={24}
        kinds={[
          { art: <Bat />, size: 20 },
          { art: <path className="hw-leaf" d="M0 10L-1 5L-7 7L-6 3L-10 0L-6-2L-7-6L-3-5L0-10L3-5L7-6L6-2L10 0L6 3L7 7L1 5Z" />, size: 13 },
          { art: <><path className="hw-candy" d="M-5 0L-10-4V4ZM5 0L10-4V4Z" /><circle className="hw-candy" r="5.5" /><path className="hw-candy-stripe" d="M-2-5C1-2-2 2 1 5" /></>, size: 14 },
        ]}
      />
    </Effects>
  ),
} satisfies SeasonalTheme;
