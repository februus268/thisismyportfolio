import { useEffect, useRef, useState } from "react";
import { Menu, Monitor, Moon, Sun, X } from "lucide-react";
import SantaHat from "./SantaHat";

const sections = [
  ["#about", "About"],
  ["#projects", "Projects"],
  ["#experience", "Experience"],
  ["#skills", "Skills"],
  ["#contact", "Contact"],
] as const;

const choices = [
  { value: "system", label: "System", Icon: Monitor },
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
] as const;

type Theme = (typeof choices)[number]["value"];
const themeKey = "portfolio-theme";

function readTheme(value: string | null | undefined): Theme {
  return value === "light" || value === "dark" ? value : "system";
}

function ThemePicker() {
  const [theme, setTheme] = useState(() => readTheme(document.documentElement.dataset.theme));

  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === themeKey || event.key === null) setTheme(readTheme(event.newValue));
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (theme === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme;
  }, [theme]);

  function selectTheme(value: Theme) {
    setTheme(value);
    try {
      if (value === "system") localStorage.removeItem(themeKey);
      else localStorage.setItem(themeKey, value);
    } catch {
      // The current tab still works when browser storage is unavailable.
    }
  }

  return (
    <fieldset className="theme-picker">
      <legend className="sr-only">Color theme</legend>
      {choices.map(({ value, label, Icon }) => (
        <label key={value} title={label}>
          <input
            type="radio"
            aria-label={label}
            name="portfolio-theme"
            value={value}
            checked={theme === value}
            onChange={() => selectTheme(value)}
          />
          <span><Icon size={16} aria-hidden="true" /><span className="sr-only">{label}</span></span>
        </label>
      ))}
    </fieldset>
  );
}

export default function Navbar() {
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 761px)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialog.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function openMenu() {
    dialog.current?.showModal();
    setMenuOpen(true);
  }

  return (
    <header className="site-header nav-centre">
      <div className="wrap nav-inner">
        <a href="#home" className="brand" aria-label="Februus.268, home">
          <span className="brand-mark" aria-hidden="true">f<span>.</span><SantaHat className="santa-hat" /></span>
          <span className="brand-name" aria-hidden="true">Februus.268</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {sections.map(([href, label]) => (
            <a href={href} className="m-link m-link--bare" key={href}>{label}</a>
          ))}
        </nav>
        <div className="nav-tools">
          <ThemePicker />
          <button
            className="menu-toggle icon-button"
            type="button"
            ref={menuButton}
            aria-label="Open menu"
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            onClick={openMenu}
          >
            <Menu size={21} aria-hidden="true" />
          </button>
        </div>
      </div>
      <dialog
        ref={dialog}
        id="mobile-menu"
        className="mobile-menu"
        aria-label="Main navigation"
        onClose={() => {
          setMenuOpen(false);
          menuButton.current?.focus({ preventScroll: true });
        }}
      >
        <div className="wrap mobile-menu-inner">
          <button
            type="button"
            className="icon-button"
            aria-label="Close menu"
            onClick={() => dialog.current?.close()}
          >
            <X size={23} aria-hidden="true" />
          </button>
          <nav aria-label="Mobile navigation">
            {sections.map(([href, label]) => (
              <a href={href} key={href} onClick={() => dialog.current?.close()}>{label}</a>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
