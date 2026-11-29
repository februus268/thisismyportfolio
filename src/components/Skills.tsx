import cloudflare from "../assets/brands/cloudflare.svg";
import fastapi from "../assets/brands/fastapi.svg";
import git from "../assets/brands/git.svg";
import python from "../assets/brands/python.svg";

const groups = [
  { label: "Languages & web basics", icon: python, items: ["C/C++", "Java", "Python", "JavaScript", "SQL", "HTML/CSS"] },
  { label: "Web frameworks", icon: fastapi, items: ["FastAPI", "Django"] },
  { label: "Cloud & CI/CD", icon: cloudflare, items: ["AWS EC2, S3 & IAM", "Cloudflare Workers & KV", "GitHub Actions"] },
  { label: "Developer tools", icon: git, items: ["Git", "GitHub", "Visual Studio Code", "Postman"] },
];

export default function Skills() {
  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <h2 id="skills-title">Technical skills</h2>
          <p>My knowledge of the technologies below is foundational. I apply what I learn through personal projects and hands-on labs.</p>
        </div>
        <div className="skills-grid">
          {groups.map(({ label, icon, items }) => (
            <article className="skill-group" key={label} data-reveal>
              <img src={icon} width="29" height="29" alt="" loading="lazy" data-visual />
              <h3>{label}</h3>
              <ul className="tag-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
