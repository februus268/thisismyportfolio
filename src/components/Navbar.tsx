import { useEffect, useRef, useState } from "react";
import { Menu, Monitor, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import SantaHat from "./SantaHat";
import { LogoBlossom } from "./TetDecorations";
import ThemeSwitcher from "./ThemeSwitcher";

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

function ColorModePicker() {
  const { mode, setMode } = useTheme();

  return (
    <fieldset className="theme-picker">
      <legend className="sr-only">Color mode</legend>
      {choices.map(({ value, label, Icon }) => (
        <label key={value} title={label}>
          <input
            type="radio"
            aria-label={label}
            name="color-mode"
            value={value}
            checked={mode === value}
            onChange={() => setMode(value)}
          />
          <span><Icon size={16} aria-hidden="true" /><span className="sr-only">{label}</span></span>
        </label>
      ))}
    </fieldset>
  );
}

export default function Navbar() {
  const { theme } = useTheme();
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
          <span className="brand-mark" aria-hidden="true">f<span>.</span>{theme === "christmas" && <SantaHat className="santa-hat" />}<LogoBlossom /></span>
          <span className="brand-name" aria-hidden="true">Februus.268</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {sections.map(([href, label]) => (
            <a href={href} className="m-link m-link--bare" key={href}>{label}</a>
          ))}
        </nav>
        <div className="nav-tools">
          <ThemeSwitcher className="theme-switcher--bar" />
          <ColorModePicker />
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
          <ThemeSwitcher className="theme-switcher--menu" />
        </div>
      </dialog>
    </header>
  );
}
