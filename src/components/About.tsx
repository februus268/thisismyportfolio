import { Braces, Cloud, Sparkles } from "lucide-react";

const interests = [
  {
    title: "Software development",
    description: "Building tools for real needs and practicing problem-solving through competitive programming.",
    Icon: Braces,
  },
  {
    title: "Cloud infrastructure",
    description: "Exploring deployment, CI/CD and how services run on AWS and Cloudflare.",
    Icon: Cloud,
  },
  {
    title: "Applied AI",
    description: "Integrating language models into applications and testing ideas through prototyping.",
    Icon: Sparkles,
  },
];

export default function About() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-title">
      <div className="wrap about-layout">
        <div className="section-heading" data-reveal>
          <h2 id="about-title">About me</h2>
          <p>I’m Quyến, an IT student in Ho Chi Minh City, Vietnam. This portfolio brings together my projects, experience and the areas I’m learning about.</p>
        </div>
        <div className="interest-list">
          {interests.map(({ title, description, Icon }) => (
            <article className="interest-row" key={title} data-reveal>
              <span className="interest-icon"><Icon size={21} aria-hidden="true" /></span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
