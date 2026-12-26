import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import Footer from "./Footer";
import { BlossomBranch } from "./TetDecorations";

export default function Contact() {
  return (
    <footer id="contact" className="closing contact-section" data-moment="word-highlight" data-moment-opts='{"from":0.98,"to":0.70}' aria-labelledby="contact-title">
      <div className="wrap contact-inner">
        <h2 id="contact-title" className="eyebrow">Contact</h2>
        <p className="mo-wh__text">Let’s talk about <strong>software</strong> and the projects we could build.</p>
        <p className="contact-note" data-reveal>I’m open to software engineering internships and conversations about new projects.</p>
        <div className="contact-links" data-reveal>
          <a className="btn btn--primary" href="mailto:nvcongquyen.work@gmail.com">
            <Mail size={17} aria-hidden="true" /> Email me
          </a>
          <a className="btn btn--secondary" href="https://github.com/februus268" target="_blank" rel="noreferrer">
            <GithubIcon size={17} /> GitHub <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a className="btn btn--secondary" href="https://www.linkedin.com/in/februus268/" target="_blank" rel="noreferrer">
            <LinkedinIcon size={17} /> LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
      <BlossomBranch flower="peach" className="tet-branch--contact" />
      <Footer />
    </footer>
  );
}
