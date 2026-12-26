import { PartyPopper } from "lucide-react";
import type { SeasonalTheme } from "../../seasonal/Decoration";
import Effects from "../../seasonal/Effects";
import { CardMark, Corner, Fireworks, Hanging, LogoBadge, Particles, Sky, Star } from "../../seasonal/parts";
import { robot } from "./robot";
import "./new-year.css";

const colors = ["gold", "blue", "pink", "teal"] as const;

const clock = (
  <>
    <path className="decor-string" d="M32 0V66" />
    <rect className="ny-gold" x="27" y="62" width="10" height="9" rx="3" />
    <circle className="ny-face" cx="32" cy="100" r="28" />
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
      <path key={angle} className="ny-hand" strokeWidth="1" d={angle % 90 ? "M0-22V-20" : "M0-22V-17"} transform={`translate(32 100) rotate(${angle})`} />
    ))}
    {/* One minute to midnight. */}
    <path className="ny-hand" d="M0 0V-12" transform="translate(32 100) rotate(-2)" />
    <path className="ny-hand" d="M0 0V-18" transform="translate(32 100) rotate(-8)" />
    <circle className="ny-gold" cx="32" cy="100" r="2.6" />
  </>
);

const starOrnament = (
  <>
    <path className="decor-string" d="M32 0V72" />
    <Star x={32} y={98} r={28} className="ny-gold" />
    <Star x={32} y={98} r={13} className="ny-pale" />
  </>
);

function Balloon({ x, y, color, late = false }: { x: number; y: number; color: (typeof colors)[number]; late?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`decor-swing${late ? " decor-swing--late" : ""}`}>
        <path className="decor-string" d="M0 27C-7 42 7 52 0 72" />
        <path className={`ny-${color}`} d="M0 24C-16 14-20 0-18-8C-15-20-7-25 0-25S15-20 18-8C20 0 16 14 0 24ZM-4 29L0 23L4 29Z" />
        <path className="ny-shine" d="M-11-6C-10-12-7-16-3-17" />
      </g>
    </g>
  );
}

const pennants = [[284, 26, 10], [252, 35, 13], [219, 41, 6], [185, 43, 0], [151, 41, -6], [118, 35, -13], [87, 25, -20]];

function Garland() {
  return (
    <Corner>
      <Balloon x={292} y={92} color="blue" late />
      <Balloon x={250} y={112} color="pink" />
      <Balloon x={272} y={82} color="gold" late />
      <path className="decor-string" d="M322 10C240 54 150 56 66 14" />
      {pennants.map(([x, y, turn], index) => (
        <path key={x} className={`ny-${colors[index % colors.length]}`} d="M-12 0H12L0 25Z" transform={`translate(${x} ${y}) rotate(${-turn})`} />
      ))}
    </Corner>
  );
}

function Flute({ x, turn }: { x: number; turn: number }) {
  return (
    <g transform={`translate(${x} 34) rotate(${turn})`}>
      <path className="ny-glass" d="M-15 0H15C16 28 13 46 0 52C-13 46-16 28-15 0ZM0 52V92M-15 93H15" />
      <path className="ny-wine" d="M-13.5 15H13.5C13 32 10 44 0 49C-10 44-13 32-13.5 15Z" />
      <circle className="ny-shine" cx="-4" cy="28" r="1.4" />
      <circle className="ny-shine" cx="4" cy="22" r="1.4" />
    </g>
  );
}

function Toast() {
  return (
    <Corner>
      <Flute x={204} turn={16} />
      <Flute x={262} turn={-16} />
      <Star x={233} y={20} r={11} className="ny-gold" />
      <Star x={210} y={12} r={5} className="ny-pink" />
      <Star x={258} y={10} r={6} className="ny-blue" />
      <path className="ny-ribbon ny-ribbon--pink" d="M320 40C304 44 312 58 298 60S306 76 292 80" />
      <path className="ny-ribbon ny-ribbon--blue" d="M160 24C170 32 158 38 168 46S156 54 164 64" />
    </Corner>
  );
}

const bits = [[30, 8, "pink"], [44, 18, "blue"], [58, 6, "gold"], [66, 24, "teal"], [50, 32, "pink"], [72, 12, "pink"], [38, 4, "teal"]] as const;

export default {
  robot,
  Logo: () => (
    <LogoBadge>
      <g transform="rotate(24)">
        <path className="ny-blue" d="M0-13L10 12H-10Z" />
        <path className="ny-gold" d="M-3.6-4L4.8 0L6.4 4L-5.2-1ZM-7 5L8.4 9L9.6 12H4L-8.2 8Z" />
        <circle className="ny-pink" cy="-13" r="4" />
      </g>
    </LogoBadge>
  ),
  Hero: () => (
    <>
      <Hanging large={clock} small={starOrnament} />
      <Garland />
    </>
  ),
  Sky: () => <Sky><Fireworks colors={["#ffd15c", "#8fb8ff", "#ff9fbd", "#8ff0dc"]} /></Sky>,
  Card: () => (
    <CardMark>
      <path className="ny-gold" d="M8 56L18 26L38 44Z" />
      <path className="ny-pink" d="M11.5 45.5L21 53L15 55L9.5 51.5ZM15 35L31 47.5L26 50L12.8 41.5Z" />
      <ellipse className="ny-blue" cx="28" cy="35" rx="13.5" ry="5" transform="rotate(42 28 35)" />
      <path className="ny-ribbon ny-ribbon--gold" d="M34 28C44 26 38 16 48 14" />
      {bits.map(([x, y, color], index) => (
        <rect key={x} className={`ny-${color}`} x={x} y={y} width="5" height="3.5" rx=".8" transform={`rotate(${index * 40} ${x} ${y})`} />
      ))}
    </CardMark>
  ),
  Contact: Toast,
  Page: () => (
    <Effects label="New Year effects" icon={<PartyPopper size={19} aria-hidden="true" />}>
      <Particles
        count={30}
        kinds={[
          { art: <rect className="ny-gold" x="-8" y="-4" width="16" height="8" rx="1.5" />, size: 10 },
          { art: <path className="ny-ribbon ny-ribbon--pink" d="M-8 6C-4-8 0 10 3-3S8-6 8-8" />, size: 13 },
          { art: <rect className="ny-blue" x="-5" y="-5" width="10" height="10" rx="1.5" />, size: 11 },
          { art: <Star r={9} className="ny-gold" />, size: 10 },
          { art: <circle className="ny-teal" r="7" />, size: 7 },
        ]}
      />
    </Effects>
  ),
} satisfies SeasonalTheme;
