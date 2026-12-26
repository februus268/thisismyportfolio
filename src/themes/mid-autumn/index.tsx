import { MoonStar } from "lucide-react";
import type { SeasonalTheme } from "../../seasonal/Decoration";
import Effects from "../../seasonal/Effects";
import { CardMark, Corner, Hanging, LogoBadge, Particles, Sky, Star } from "../../seasonal/parts";
import { robot } from "./robot";
import "./mid-autumn.css";

/** The traditional five-pointed star lantern inside a ring. */
function StarLantern({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path className="ma-tassel" d="M-17 24V44M17 24V44M0 28V40" />
      <Star r={28} className="ma-red" />
      <path className="ma-line" strokeWidth="1.4" d="M0 0V-26M0 0L25-8M0 0L15 21M0 0L-15 21M0 0L-25-8" />
      <circle className="ma-line" r="28" />
      <circle className="ma-gold" r="5" />
    </g>
  );
}

function CarpLantern({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="ma-red" d="M34 0C46-6 50-18 62-20C56-8 56 6 64 20C50 18 46 6 34 0ZM-6-16C0-28 14-28 20-24C16-20 16-16 16-12ZM-2 15C2 24 10 26 16 25C13 20 13 16 12 13Z" />
      <path className="ma-orange" d="M-38 2C-28-16-8-20 8-16C22-13 32-6 38 0C32 8 22 14 8 16C-10 19-28 16-38 2Z" />
      <path className="ma-scale" d="M-12-15C-6-6-6 8-12 16M0-8C4-4 4 1 0 4M12-10C16-6 16-1 12 2M8 4C12 7 12 10 8 13M22-5C25-2 25 3 22 6" />
      <circle cx="-24" cy="-3" r="4" fill="#fff" />
      <circle cx="-25" cy="-3" r="2" fill="#2a2f45" />
      <path className="ma-tassel" d="M0 18V32M-6 18V28M6 18V28" />
    </g>
  );
}

const cloudPath = "M0 0C-10 0-14-10-5-13C-5-24 11-27 16-18C24-26 38-20 37-11C48-12 50 0 40 0Z";

function MoonAndRabbit() {
  return (
    <Corner>
      <circle className="ma-halo" cx="232" cy="88" r="84" />
      <circle className="ma-moon" cx="232" cy="88" r="64" />
      <circle className="ma-crater" cx="202" cy="62" r="10" />
      <circle className="ma-crater" cx="262" cy="56" r="7" />
      <circle className="ma-crater" cx="270" cy="96" r="11" />
      <g transform="translate(228 112)">
        <circle className="ma-rabbit" cx="21" cy="12" r="6" />
        <ellipse className="ma-rabbit" cx="4" cy="8" rx="19" ry="15" />
        <ellipse className="ma-rabbit" cx="-8" cy="-33" rx="4.5" ry="14" transform="rotate(-8 -8 -33)" />
        <ellipse className="ma-rabbit" cx="1" cy="-32" rx="4.5" ry="14" transform="rotate(14 1 -32)" />
        <ellipse className="ma-ear" cx="-8" cy="-33" rx="2" ry="9" transform="rotate(-8 -8 -33)" />
        <circle className="ma-rabbit" cx="-6" cy="-12" r="12" />
        <circle cx="-11" cy="-13" r="1.6" fill="#2a2f45" />
        <circle className="ma-ear" cx="-17" cy="-9" r="1.5" />
        <ellipse className="ma-rabbit" cx="-6" cy="21" rx="7" ry="3.5" />
      </g>
      <path className="ma-cloud" d={cloudPath} transform="translate(250 154) scale(1.3)" />
      <path className="ma-cloud" d={cloudPath} transform="translate(148 142) scale(1.1)" />
      <path className="ma-cloud" d={cloudPath} transform="translate(128 60) scale(.7)" />
    </Corner>
  );
}

function LanternPole() {
  return (
    <Corner>
      <path className="ma-stick" d="M322 8L96 40" />
      <g transform="translate(118 37)">
        <g className="decor-swing">
          <path className="decor-string" d="M0 0V44" />
          <CarpLantern x={0} y={60} />
        </g>
      </g>
      <g transform="translate(234 20)">
        <g className="decor-swing decor-swing--late">
          <path className="decor-string" d="M0 0V40" />
          <StarLantern y={68} />
        </g>
      </g>
    </Corner>
  );
}

const hangingStar = (
  <>
    <path className="decor-string" d="M32 0V62" />
    <StarLantern x={32} y={92} />
  </>
);
const hangingRound = (
  <>
    <path className="decor-string" d="M32 0V56" />
    <circle className="ma-orange" cx="32" cy="86" r="27" />
    <path className="ma-scale" d="M32 59V113M32 59C14 70 14 102 32 113M32 59C50 70 50 102 32 113" />
    <rect className="ma-red" x="22" y="54" width="20" height="7" rx="2" />
    <rect className="ma-red" x="22" y="111" width="20" height="7" rx="2" />
    <path className="ma-tassel" d="M27 118V142M32 118V150M37 118V142" />
  </>
);

const skyLantern = (
  <>
    <circle className="ma-halo" r="9.5" />
    <path className="ma-orange" d="M-5-7C-2-9 2-9 5-7L4 5H-4Z" />
    <path className="ma-glow" d="M-2.5 5C-3 0-1-3 0-5C1-3 3 0 2.5 5Z" />
  </>
);
const skyLanterns = [
  { left: 12, top: 12, size: 11 },
  { left: 28, top: 30, size: 7 },
  { left: 43, top: 9, size: 8 },
  { left: 60, top: 20, size: 6 },
  { left: 86, top: 10, size: 10 },
];

export default {
  robot,
  Logo: () => <LogoBadge><StarLantern scale={0.5} /></LogoBadge>,
  Hero: () => (
    <>
      <Hanging large={hangingStar} small={hangingRound} />
      <MoonAndRabbit />
    </>
  ),
  Sky: () => (
    <Sky>
      {skyLanterns.map(({ left, top, size }, index) => (
        <svg
          key={left}
          className={`decor-swing${index % 2 ? " decor-swing--late" : ""}`}
          viewBox="-10 -10 20 20"
          style={{ left: `${left}%`, top: `${top}%`, width: `${size}%` }}
        >
          {skyLantern}
        </svg>
      ))}
    </Sky>
  ),
  Card: ({ index }) => (
    <CardMark>
      {index % 2 ? (
        <StarLantern x={40} y={27} scale={0.8} />
      ) : (
        <g transform="translate(40 32)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((turn) => <circle key={turn} className="ma-cake" cy="-17" r="8.5" transform={`rotate(${turn})`} />)}
          <circle className="ma-cake" r="19" />
          <circle className="ma-cake-line" r="14" />
          {[0, 60, 120, 180, 240, 300].map((turn) => <path key={turn} className="ma-cake-line" d="M0-2C-4-5-3-9 0-11C3-9 4-5 0-2" transform={`rotate(${turn})`} />)}
        </g>
      )}
    </CardMark>
  ),
  Contact: LanternPole,
  Page: () => (
    <Effects label="Mid-Autumn effects" icon={<MoonStar size={19} aria-hidden="true" />}>
      <Particles
        rise
        count={24}
        kinds={[
          { art: skyLantern, size: 20 },
          { art: <><circle className="ma-halo" r="10" /><circle className="ma-gold" r="4" /></>, size: 9 },
          { art: <Star r={9} className="ma-gold" />, size: 8 },
        ]}
      />
    </Effects>
  ),
} satisfies SeasonalTheme;
