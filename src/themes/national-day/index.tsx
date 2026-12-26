import { Star as StarIcon } from "lucide-react";
import type { SeasonalTheme } from "../../seasonal/Decoration";
import Effects from "../../seasonal/Effects";
import { CardMark, Corner, Fireworks, Hanging, LogoBadge, Particles, Sky, Star } from "../../seasonal/parts";
import { robot } from "./robot";
import "./national-day.css";

/** The flag at its official 2:3 ratio, with the star's radius a fifth of the width. */
function Flag({ width }: { width: number }) {
  const height = (width * 2) / 3;
  return (
    <>
      <rect className="nat-red" x={-width / 2} width={width} height={height} />
      <Star y={height / 2} r={width / 5} className="nat-gold" />
    </>
  );
}

const hangingFlag = (
  <>
    <path className="decor-string" d="M32 0V56M32 56L3 68M32 56L61 68" />
    <g transform="translate(32 68)"><Flag width={60} /></g>
    <path className="decor-string" d="M2 108H62" />
  </>
);

function Dove({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path className="nat-dove" d="M4-2C4-14 12-22 24-26C22-12 18-4 10 2Z" />
      <path className="nat-dove" d="M-30-2C-28-7-23-9-19-7C-14-4-8-5-2-6C10-6 20-2 32 6C24 6 20 8 14 9C4 13-10 12-17 3C-20 0-24-1-30-2Z" />
      <path className="nat-dove" d="M-4-3C-10-14-8-26 2-34C8-22 12-10 10 2C5 3 0 1-4-3Z" />
      <circle cx="-23" cy="-4" r="1.2" fill="#2a2f45" />
    </g>
  );
}

const flags = [[288, 25, 14], [240, 40, 10], [190, 45, 0], [140, 40, -10], [94, 26, -16]];

function FlagGarland() {
  return (
    <Corner>
      <path className="decor-string" d="M322 10C240 56 146 58 66 12" />
      {flags.map(([x, y, turn], index) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${-turn})`}>
          <g className={`decor-swing${index % 2 ? " decor-swing--late" : ""}`}><Flag width={38} /></g>
        </g>
      ))}
      <Dove x={246} y={122} scale={0.9} />
      <Dove x={176} y={134} scale={0.6} />
    </Corner>
  );
}

const petalPath = "M0 0C-9-8-8-20 0-28C8-20 9-8 0 0Z";

function Lotus({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {[-72, 72, -48, 48].map((turn) => <path key={turn} className="nat-petal nat-petal--back" d={petalPath} transform={`rotate(${turn})`} />)}
      <ellipse className="nat-gold" cy="-15" rx="8" ry="5" />
      {[-24, 24, 0].map((turn) => <path key={turn} className="nat-petal" d={petalPath} transform={`rotate(${turn})`} />)}
    </g>
  );
}

function LotusPond() {
  return (
    <Corner>
      <path className="nat-stem" d="M262 84C262 104 270 118 268 134M196 106C196 116 200 126 204 134" />
      <ellipse className="nat-lotus-leaf" cx="238" cy="138" rx="66" ry="11" />
      <ellipse className="nat-lotus-leaf" cx="172" cy="146" rx="32" ry="6" />
      <Lotus x={262} y={88} scale={1.7} />
      <Lotus x={196} y={110} scale={1.05} />
      <Dove x={172} y={54} scale={0.8} />
    </Corner>
  );
}

const balloon = (color: "red" | "gold") => (
  <>
    <path className="decor-string" d="M0 5C-2 9 2 11 0 16" strokeWidth=".6" />
    <path className={`nat-${color}`} d="M0 5C-6 1-7-3-6-6C-5-9-2-10 0-10S5-9 6-6C7-3 6 1 0 5Z" />
    <path className="nat-shine" strokeWidth="1" d="M-3.5-5C-3-7-2-8-.5-8" />
  </>
);

export default {
  robot,
  Logo: () => (
    <LogoBadge>
      <circle className="nat-red" r="15" />
      <Star r={10} className="nat-gold" />
    </LogoBadge>
  ),
  Hero: () => (
    <>
      <Hanging large={hangingFlag} small={hangingFlag} />
      <FlagGarland />
    </>
  ),
  Sky: () => <Sky><Fireworks colors={["#ffde2e", "#ff7a6b", "#fff0a8", "#ffb84a"]} /></Sky>,
  Card: () => (
    <CardMark>
      <ellipse className="nat-lotus-leaf" cx="40" cy="48" rx="30" ry="7" />
      <Lotus x={40} y={48} scale={1.35} />
    </CardMark>
  ),
  Contact: LotusPond,
  Page: () => (
    <Effects label="Holiday effects" icon={<StarIcon size={19} aria-hidden="true" />}>
      <Particles
        rise
        count={24}
        kinds={[
          { art: balloon("red"), size: 20 },
          { art: <Star r={9} className="nat-star" />, size: 10 },
          { art: balloon("gold"), size: 18 },
        ]}
      />
    </Effects>
  ),
} satisfies SeasonalTheme;
