import { Heart as HeartIcon } from "lucide-react";
import type { SeasonalTheme } from "../../seasonal/Decoration";
import Effects from "../../seasonal/Effects";
import { CardMark, Corner, Hanging, LogoBadge, Particles, Sky } from "../../seasonal/parts";
import { robot } from "./robot";
import "./valentine.css";

type Color = "red" | "rose" | "pink";

const heartPath = "M0 9C-13 0-10-8-5-8C-2-8 0-6 0-4C0-6 2-8 5-8C10-8 13 0 0 9Z";

function Heart({ x = 0, y = 0, scale = 1, turn = 0, color }: { x?: number; y?: number; scale?: number; turn?: number; color: Color }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`}>
      <path className={`val-${color}`} d={heartPath} />
      <path className="val-shine" d="M-7-2C-7-4-6-5.5-4.5-5.5" />
    </g>
  );
}

const hangingHeart = (color: Color) => (
  <>
    <path className="decor-string" d="M32 0V80" />
    <Heart x={32} y={100} scale={2.8} color={color} />
    <path className="decor-string" d="M32 124V140" />
    <Heart x={32} y={146} scale={0.8} color="pink" />
  </>
);

const garland: [number, number, number, number, Color][] = [
  [292, 25, 14, 1.2, "pink"],
  [256, 39, 30, 1.7, "red"],
  [214, 46, 16, 1.2, "rose"],
  [172, 47, 40, 1.9, "rose"],
  [130, 39, 14, 1.2, "pink"],
  [94, 27, 24, 1.4, "red"],
];

function HeartGarland() {
  return (
    <Corner>
      <path className="decor-string" d="M322 10C240 60 146 58 66 12" />
      {garland.map(([x, y, length, scale, color], index) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <g className={`decor-swing${index % 2 ? " decor-swing--late" : ""}`}>
            <path className="decor-string" d={`M0 0V${length}`} />
            <Heart y={length + 4 * scale} scale={scale} color={color} />
          </g>
        </g>
      ))}
    </Corner>
  );
}

function Rose({ x, y, turn, length }: { x: number; y: number; turn: number; length: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path className="val-stem" d={`M0 8V${length}`} />
      <path className="val-leaf" d="M0 34C8 24 18 26 22 22C22 34 12 40 0 38ZM0 50C-8 40-16 42-20 38C-20 50-10 55 0 54Z" />
      <path className="val-red" d="M-14-4C-14-14-6-16 0-16S14-14 14-4C14 8 6 14 0 14S-14 8-14-4Z" />
      <path className="val-swirl" d="M-3-3C-2-7 5-6 4-1C3 4-6 4-7-2C-8-9 2-12 8-7M-13-2C-9 6-2 8 2 6M13-3C12 4 6 9 1 10" />
    </g>
  );
}

function LoveLetter() {
  return (
    <Corner>
      <Rose x={176} y={52} turn={-24} length={88} />
      <Rose x={296} y={48} turn={20} length={88} />
      <g transform="rotate(-6 236 90)">
        <rect className="val-paper" x="186" y="60" width="100" height="66" rx="4" />
        <path className="val-flap" d="M186 64C186 61 188 60 190 60H282C284 60 286 61 286 64L236 100Z" />
        <Heart x={236} y={96} scale={1.3} color="red" />
      </g>
      <Heart x={236} y={32} scale={1.2} color="rose" turn={-8} />
      <Heart x={262} y={18} scale={0.8} color="pink" turn={12} />
    </Corner>
  );
}

const skyHearts = [
  { left: 24, top: 24, size: 20, delay: 0, color: "#ff8fab" },
  { left: 70, top: 18, size: 15, delay: 1.7, color: "#ffc2d4" },
  { left: 46, top: 14, size: 17, delay: 3.6, color: "#ff6b8f" },
  { left: 86, top: 42, size: 13, delay: 5.2, color: "#ffd9e3" },
];

export default {
  robot,
  Logo: () => <LogoBadge><Heart scale={1.35} turn={12} color="red" /></LogoBadge>,
  Hero: () => (
    <>
      <Hanging large={hangingHeart("red")} small={hangingHeart("rose")} />
      <HeartGarland />
    </>
  ),
  Sky: () => (
    <Sky>
      {skyHearts.map(({ left, top, size, delay, color }) => (
        <svg
          key={left}
          className="decor-burst"
          viewBox="-13 -13 26 26"
          style={{ left: `${left}%`, top: `${top}%`, width: `${size}%`, color, animationDelay: `${delay}s` }}
        >
          <path d={heartPath} fill="none" strokeWidth=".8" strokeDasharray=".1 2.2" />
          <path d={heartPath} stroke="none" transform="scale(.55)" />
        </svg>
      ))}
    </Sky>
  ),
  Card: ({ index }) => (
    <CardMark>
      <path className="val-arrow" d="M4 50L76 14M66 13L76 14L71 23M4 50L6 42M4 50L12 53M10 47L12 39M10 47L18 50" />
      <Heart x={32} y={32} scale={1.7} turn={-10} color={index % 2 ? "rose" : "red"} />
      <Heart x={54} y={24} scale={1.2} turn={14} color="pink" />
    </CardMark>
  ),
  Contact: LoveLetter,
  Page: () => (
    <Effects label="Valentine effects" icon={<HeartIcon size={19} aria-hidden="true" />}>
      <Particles
        rise
        count={24}
        kinds={[
          { art: <Heart color="red" />, size: 14 },
          { art: <Heart color="pink" />, size: 17 },
          { art: <Heart color="rose" />, size: 11 },
        ]}
      />
    </Effects>
  ),
} satisfies SeasonalTheme;
