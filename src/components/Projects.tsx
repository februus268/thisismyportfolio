import { ArrowUpRight, CalendarDays, Play, Puzzle, Scan } from "lucide-react";
import award from "../assets/vietgoo-award.webp";
import popup from "../assets/utelity-popup.png";

const projects = [
  {
    id: "utelity",
    name: "Utelity",
    date: "2026-11",
    dateLabel: "Nov 2026",
    description: "A bilingual browser extension for HCMUTE students to find campus events, check registration deadlines and open official sign-up links.",
    detail: "Cached results and a fallback API keep the feed available. A toolbar badge counts unread events.",
    technologies: ["JavaScript", "Python", "Cloudflare", "GitHub Actions"],
    image: {
      src: popup,
      alt: "Utelity browser popup showing campus events and their registration status.",
      width: 382,
      height: 599,
      appearance: "utelity",
    },
    url: "https://github.com/februus268/Utelity-Releases/releases/latest",
    linkLabel: "See releases",
    demo: `${import.meta.env.BASE_URL}utelity_animation.html`,
  },
  {
    id: "vietgoo",
    name: "VietGoo",
    date: "2026-09",
    dateLabel: "Aug–Sep 2026",
    description: "An AI travel companion for discovering Vietnamese landmarks and local culture. I used the Gemini API to generate historical stories and audio tours.",
    detail: "Top 500 nationwide in AI Riser Vietnam 2026.",
    technologies: ["TypeScript", "Gemini API"],
    image: {
      src: award,
      alt: "AI Riser Vietnam 2026 Top 500 certificate awarded to Ngô Võ Công Quyến.",
      width: 1100,
      height: 778,
      appearance: "certificate",
    },
    url: "https://vietgoo.ai.studio/",
    linkLabel: "Try VietGoo",
  },
];

function ProjectArtwork({ image }: { image: (typeof projects)[number]["image"] }) {
  const screenshot = <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />;

  if (image.appearance === "utelity") {
    return (
      <div className="project-media project-media--utelity" data-visual>
        <div className="utelity-browser">
          <div className="utelity-chrome" aria-hidden="true">
            <span className="utelity-window-controls"><i /><i /><i /></span>
            <span>Utelity</span>
            <Puzzle size={13} />
          </div>
          <div className="utelity-browser-body">
            <div className="utelity-preview-copy" aria-hidden="true">
              <CalendarDays size={23} />
              <strong>Campus events</strong>
              <span>Browser extension</span>
            </div>
            <div className="utelity-screen">{screenshot}</div>
          </div>
        </div>
      </div>
    );
  }

  return <div className="project-media project-media--certificate" data-visual>{screenshot}</div>;
}

export default function Projects() {
  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <h2 id="projects-title">Selected projects</h2>
          <p>Tools and prototypes I’ve built to solve problems and try out ideas.</p>
        </div>
        <div className="project-list">
          {projects.map(({ id, name, date, dateLabel, description, detail, technologies, image, url, linkLabel, demo }) => (
            <article className="project-card" id={id} key={id} data-reveal>
              <ProjectArtwork image={image} />
              <div className="project-copy">
                <p className="eyebrow"><time dateTime={date}>{dateLabel}</time></p>
                <h3>{name}</h3>
                <p>{description}</p>
                <p>{detail}</p>
                <ul className="tag-list" aria-label={`${name} technologies`}>
                  {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
                <div className="project-actions">
                  <a className="project-link m-link" href={url} target="_blank" rel="noreferrer">
                    {linkLabel} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  {demo && (
                    <a className="project-link m-link" href={demo} target="_blank" rel="noreferrer">
                      Run pipeline demo <Play size={14} aria-hidden="true" />
                    </a>
                  )}
                  {image.appearance === "certificate" && (
                    <a className="project-link m-link" href={image.src} target="_blank" rel="noreferrer">
                      Open certificate <Scan size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
