import { Suspense, use, type ComponentType } from "react";
import type { RobotOutfit } from "./robot";

/** The places on the page that a seasonal theme can decorate. Every one is optional. */
export type SeasonalTheme = {
  Logo?: ComponentType;
  Hero?: ComponentType;
  Sky?: ComponentType;
  Card?: ComponentType<{ index: number }>;
  Contact?: ComponentType;
  Page?: ComponentType;
  /** Drawn on the intro canvas, so it is not a component. */
  robot?: RobotOutfit;
};

// Each folder in src/themes is a theme named after its data-theme value. Vite gives each one its own
// file, so visitors download only the theme in season.
const themes = import.meta.glob<{ default: SeasonalTheme }>("../themes/*/index.tsx");
const load = themes[`../themes/${document.documentElement.dataset.theme}/index.tsx`];

// Decorations are optional: a day without a theme, or a failed download, leaves the plain page.
export const activeTheme: Promise<SeasonalTheme> = load
  ? load().then((module) => module.default).catch(() => ({}))
  : Promise.resolve({});

type Props = { slot: Exclude<keyof SeasonalTheme, "Card" | "robot"> } | { slot: "Card"; index: number };

function Slot(props: Props) {
  const theme = use(activeTheme);
  if (props.slot === "Card") return theme.Card ? <theme.Card index={props.index} /> : null;
  const Part = theme[props.slot];
  return Part ? <Part /> : null;
}

export default function Decoration(props: Props) {
  return <Suspense fallback={null}><Slot {...props} /></Suspense>;
}
