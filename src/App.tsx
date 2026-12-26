import { useEffect } from "react";
import ChristmasTheme from "./components/ChristmasTheme";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import { useScrollReveal } from "./hooks/useScrollReveal";

export default function App() {
  useScrollReveal();

  useEffect(() => {
    const assets = new URL(`${import.meta.env.BASE_URL}taste/`, document.baseURI);
    void Promise.allSettled([
      import(/* @vite-ignore */ new URL("motion/motion.js", assets).href),
      import(/* @vite-ignore */ new URL("moments/moments.js", assets).href),
    ]);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Projects />
        <Education />
        <Skills />
      </main>
      <Contact />
      <ChristmasTheme />
    </>
  );
}
