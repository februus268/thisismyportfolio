import { ArrowDown, ArrowUpRight, Blocks, Cloud, PanelsTopLeft } from "lucide-react";
import popup from "../assets/utelity-popup.png";

export default function Hero() {
  return (
    <section id="home" className="hero hero--centred" data-enter aria-labelledby="hero-title">
      <div className="wrap hero-inner">
        <div className="hero-copy hero-text" id="about">
          <p className="eyebrow hero-name" data-enter-item><span aria-hidden="true" />Ngô Võ Công Quyến</p>
          <h1 id="hero-title" data-enter-whole>Software engineering<br className="hero-break" /> portfolio<span className="accent">.</span></h1>
          <p className="hero-lead" data-enter-item>
            I’m a first-year IT student at HCMUTE in Ho Chi Minh City. I build campus tools and AI applications.
          </p>
          <div className="hero-actions" data-enter-item>
            <a className="btn btn--primary" href="#projects">See projects <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="btn btn--secondary" href="#contact">Contact me <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>

        <div className="hero-visual" data-visual>
          <div className="app-frame">
            <div className="app-bar">
              <span className="window-controls" aria-hidden="true"><i /><i /><i /></span>
              <span>Utelity</span>
              <PanelsTopLeft size={15} aria-hidden="true" />
            </div>
            <div className="app-body">
              <div className="app-summary">
                <p className="app-label">HCMUTE · Browser extension</p>
                <p className="app-title">Campus events in your browser</p>
                <div className="app-route" aria-hidden="true">
                  <span><Blocks size={15} /> Events</span>
                  <span><Cloud size={15} /> Cloudflare</span>
                  <span><PanelsTopLeft size={15} /> Utelity</span>
                </div>
              </div>
              <img
                className="app-screenshot"
                src={popup}
                alt="Utelity shows HCMUTE campus events, registration status and official links in a browser popup."
                width="382"
                height="599"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
