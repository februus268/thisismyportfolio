import { Braces, Cloud, Sparkles } from "lucide-react";

const interests = [
  {
    title: "Software development",
    description: "Practicing programming and problem-solving through personal projects and competitive programming.",
    Icon: Braces,
  },
  {
    title: "Cloud infrastructure",
    description: "Learning cloud and deployment fundamentals through AWS labs and small projects on Cloudflare.",
    Icon: Cloud,
  },
  {
    title: "Applied AI",
    description: "Learning to integrate language models into applications and testing ideas through small prototypes.",
    Icon: Sparkles,
  },
];

export default function About() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-title">
      <div className="wrap about-layout">
        <div className="section-heading" data-reveal>
          <h2 id="about-title">About me</h2>
          <p>I'm Quyen, an IT student in Ho Chi Minh City, Vietnam. I’m building a foundation in software development, cloud infrastructure and applied AI through projects and hands-on labs.</p>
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
