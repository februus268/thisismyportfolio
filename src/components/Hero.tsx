import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="hero" data-enter aria-labelledby="hero-title">
      <div className="wrap hero-inner">
        <div className="hero-copy hero-text">
          <p className="eyebrow hero-name"><span aria-hidden="true" />Ngô Võ Công Quyến</p>
          <h1 id="hero-title" data-enter-whole>februus<span className="accent" aria-hidden="true">.</span></h1>
          <p className="hero-lead">
            I build software and explore how cloud infrastructure and AI can make it more useful.
          </p>
          <div className="hero-actions">
            <a className="btn btn--primary" href="#about">About me <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="btn btn--secondary" href="#projects">See projects <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>

        <div className="identity-graphic" data-enter-media data-visual aria-hidden="true">
          <div className="identity-orbit" />
          <div className="identity-monogram">f<span>.</span></div>
        </div>
      </div>
    </section>
  );
}
