import { CalendarHeart, Flower, Palette, Snowflake } from "lucide-react";
import { useTheme, type ThemeChoice } from "../hooks/useTheme";

const options = [
  { value: "auto", label: "Seasonal (auto)", Icon: CalendarHeart },
  { value: "default", label: "Default", Icon: Palette },
  { value: "christmas", label: "Christmas", Icon: Snowflake },
  { value: "tet-minimalist", label: "Lunar New Year", Icon: Flower },
] as const;

/** A native select under a styled face, so keyboard and mobile pickers work as usual. */
export default function ThemeSwitcher({ className = "" }: { className?: string }) {
  const { choice, setTheme } = useTheme();
  const { label, Icon } = options.find(({ value }) => value === choice) ?? options[0];

  return (
    <label className={`theme-switcher ${className}`} title={`Theme: ${label}`}>
      <Icon size={17} aria-hidden="true" />
      <span className="theme-switcher-name" aria-hidden="true">{label}</span>
      <select aria-label="Site theme" value={choice} onChange={(event) => setTheme(event.target.value as ThemeChoice)}>
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </label>
  );
}
