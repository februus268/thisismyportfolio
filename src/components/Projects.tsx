import { ArrowUpRight } from "lucide-react";
import award from "../assets/vietgoo-award.webp";

const utelityRelease = "https://github.com/februus268/Utelity-Releases/releases/latest";
const vietgooDemo = "https://vietgoo.ai.studio/";

export default function Projects() {
  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="section-heading">
          <h2 id="projects-title">Selected projects</h2>
          <p>A campus events extension and an AI travel companion.</p>
        </div>
        <div className="project-list">
          <article className="project-row" id="utelity">
            <div className="project-copy">
              <p className="eyebrow"><time dateTime="2026-11">Nov 2026</time></p>
              <h3>Utelity</h3>
              <p>A bilingual browser extension for HCMUTE students to find campus events, check registration deadlines and open official sign-up links.</p>
              <p>The popup uses cached results and a fallback API. A toolbar badge counts unread events.</p>
              <ul className="tag-list" aria-label="Utelity technologies">
                <li>JavaScript</li><li>Python</li><li>Cloudflare</li><li>GitHub Actions</li>
              </ul>
              <a className="project-link m-link" href={utelityRelease} target="_blank" rel="noreferrer">
                See Utelity releases <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <iframe
              className="project-demo"
              title="Interactive diagram of the Utelity data pipeline"
              src={`${import.meta.env.BASE_URL}utelity_animation.html`}
              loading="lazy"
              data-visual
            />
          </article>

          <article className="project-row" id="vietgoo">
            <div className="project-copy">
              <p className="eyebrow"><time dateTime="2026-08">Aug</time>–<time dateTime="2026-09">Sep 2026</time></p>
              <h3>VietGoo</h3>
              <p>An AI travel companion for discovering Vietnamese landmarks and local culture. I integrated the Gemini API to generate localized historical stories and audio tours.</p>
              <p>Top 500 nationwide in AI Riser Vietnam 2026.</p>
              <ul className="tag-list" aria-label="VietGoo technologies">
                <li>TypeScript</li><li>Gemini API</li>
              </ul>
              <a className="project-link m-link" href={vietgooDemo} target="_blank" rel="noreferrer">
                Try VietGoo <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="award-frame" data-visual>
              <img src={award} width="1100" height="778" loading="lazy" alt="AI Riser Vietnam 2026 Top 500 certificate awarded to Ngô Võ Công Quyến." />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
