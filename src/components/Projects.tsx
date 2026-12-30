import { ArrowUpRight, Play, Scan } from "lucide-react";
import capcutPreview from "../assets/capcut-template-agent-preview.png";
import eduRoomPreview from "../assets/eduroom-macos-preview.jpg";
import award from "../assets/vietgoo-award.webp";
import utelityPreview from "../assets/utelity-macos-preview.jpg";
import Decoration from "../seasonal/Decoration";

const projects = [
  {
    id: "capcut-template-agent",
    name: "CapCut Template Agent",
    date: "2026-12",
    dateLabel: "Dec 2026",
    description: "A multi-agent tool that turns music into beat-synced, editable CapCut templates.",
    detail: "LangGraph coordinates beat analysis, edit planning and rendering. In the Streamlit studio, creators approve the music excerpt, preview a vertical cut and export an editable draft.",
    technologies: ["Python", "LangGraph", "Streamlit", "Librosa", "MoviePy"],
    image: {
      src: capcutPreview,
      alt: "CapCut Template Agent social preview showing progress, a storyboard and a vertical video in a macOS-style window.",
      width: 1280,
      height: 640,
      appearance: "preview",
    },
    url: "https://github.com/februus268/capcut-template-agent",
    linkLabel: "View repository",
  },
  {
    id: "utelity",
    name: "Utelity",
    date: "2026-11",
    dateLabel: "Nov 2026",
    description: "A bilingual browser extension for HCMUTE students to find campus events, check registration deadlines and open official sign-up links.",
    detail: "A background service worker fetches events directly from the Youth HCMUTE API and saves the last successful update in browser storage for when the API is unavailable.",
    technologies: ["JavaScript", "HTML/CSS", "Manifest V3"],
    image: {
      src: utelityPreview,
      alt: "Utelity popup in a macOS-style browser window showing HCM-UTE events and a registration button.",
      width: 1280,
      height: 640,
      appearance: "preview",
    },
    url: "https://microsoftedge.microsoft.com/addons/detail/utelity/kbpfnpdcihphplocnipmjlbbdpcfeddj",
    linkLabel: "View release",
    repository: "https://github.com/februus268/Utelity-Releases",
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
  {
    id: "eduroom",
    name: "EduRoom",
    date: "2026-08",
    dateLabel: "Aug 2026",
    description: "A classroom scheduling and room-booking web app for Vietnamese high schools.",
    detail: "Teachers check availability and book rooms by teaching period. Academic staff approve requests, track room use and export reports.",
    technologies: ["Next.js 16", "React 19", "CoreUI 5", "FastAPI", "PostgreSQL 17", "Docker Compose"],
    image: {
      src: eduRoomPreview,
      alt: "EduRoom overview in a macOS-style window, showing booked and pending periods, room status and the morning room schedule.",
      width: 2560,
      height: 1280,
      appearance: "preview",
    },
    url: "https://github.com/februus268/EduRoom",
    linkLabel: "View repository",
  },
];

function ProjectArtwork({ image, name, index }: { image: (typeof projects)[number]["image"]; name: string; index: number }) {
  const screenshot = <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />;

  if (image.appearance === "preview") {
    return (
      <a className="project-media project-media--preview" href={image.src} target="_blank" rel="noreferrer" aria-label={`Open the full ${name} preview`} data-visual>
        {screenshot}
        <Decoration slot="Card" index={index} />
      </a>
    );
  }

  return <div className="project-media project-media--certificate" data-visual>{screenshot}<Decoration slot="Card" index={index} /></div>;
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
          {projects.map(({ id, name, date, dateLabel, description, detail, technologies, image, url, linkLabel, repository, demo }, index) => (
            <article className="project-card" id={id} key={id} data-reveal>
              <ProjectArtwork image={image} name={name} index={index} />
              <div className="project-copy">
                <p className="eyebrow"><time dateTime={date}>{dateLabel}</time></p>
                <h3>{name}</h3>
                <p className="project-lead">{description}</p>
                <p>{detail}</p>
                <ul className="tag-list" aria-label={`${name} technologies`}>
                  {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
                <div className="project-actions">
                  <a className="project-link m-link" href={url} target="_blank" rel="noreferrer">
                    {linkLabel} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  {repository && (
                    <a className="project-link m-link" href={repository} target="_blank" rel="noreferrer">
                      View repository <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                  {demo && (
                    <a className="project-link m-link" href={demo} target="_blank" rel="noreferrer">
                      Open pipeline demo <Play size={14} aria-hidden="true" />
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
