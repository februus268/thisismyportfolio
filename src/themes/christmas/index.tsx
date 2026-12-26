import { Snowflake } from "lucide-react";
import Snowfall from "react-snowfall";
import { useColorMode } from "../../hooks/useColorMode";
import type { SeasonalTheme } from "../../seasonal/Decoration";
import Effects from "../../seasonal/Effects";
import SantaHat from "./SantaHat";
import { robot } from "./robot";
import "./christmas.css";

// Constant references keep the canvas from being reconfigured on every render.
const snowStyle = { position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 50, pointerEvents: "none" } as const;
const flakeRadius: [number, number] = [0.8, 3];
const flakeSpeed: [number, number] = [0.4, 1.3];
const flakeWind: [number, number] = [-0.4, 0.8];

function Snow() {
  const { dark } = useColorMode();
  return (
    <Snowfall
      snowflakeCount={60}
      color={dark ? "rgba(255, 255, 255, 0.65)" : "rgba(108, 137, 168, 0.5)"}
      radius={flakeRadius}
      speed={flakeSpeed}
      wind={flakeWind}
      style={snowStyle}
    />
  );
}

export default {
  robot,
  Logo: () => <SantaHat className="santa-hat" />,
  Page: () => (
    <Effects label="Snow effect" icon={<Snowflake size={19} aria-hidden="true" />}>
      <Snow />
    </Effects>
  ),
} satisfies SeasonalTheme;
