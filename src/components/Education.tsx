import aws from "../assets/brands/aws.svg";

export default function Education() {
  return (
    <section id="experience" className="section experience-section" aria-labelledby="experience-title">
      <div className="wrap experience-layout">
        <div className="section-heading" data-reveal>
          <h2 id="experience-title">Experience &amp; education</h2>
          <p>University, cloud labs and competitive programming.</p>
          <div className="cloud-labs" data-visual>
            <img src={aws} width="37" height="37" alt="AWS" loading="lazy" />
            <span>Cloud Quest labs</span>
            <ul className="tag-list" aria-label="AWS services studied"><li>EC2</li><li>S3</li><li>IAM</li></ul>
          </div>
        </div>
        <div className="timeline">
          <article className="timeline-entry" data-reveal>
            <p className="eyebrow"><time dateTime="2026-10">Oct 2026</time> – Present</p>
            <div>
              <h3>Cloud Builder Member</h3>
              <p className="timeline-place">AWS Student Builder Group · HCMUTE</p>
              <p>Completed cloud architecture labs, studied for the AWS Certified Cloud Practitioner exam, and explored cloud deployment with other student builders.</p>
            </div>
          </article>
          <article className="timeline-entry" id="education" data-reveal>
            <p className="eyebrow">Expected <time dateTime="2030">2030</time></p>
            <div>
              <h3>Engineer’s degree in Information Technology</h3>
              <p className="timeline-place">Ho Chi Minh City University of Technology and Education</p>
              <p>English-taught program in Ho Chi Minh City, Vietnam.</p>
            </div>
          </article>
          <article className="timeline-entry" data-reveal>
            <p className="eyebrow"><time dateTime="2024">2024</time>–<time dateTime="2026">2026</time></p>
            <div>
              <h3>Informatics Contestant</h3>
              <p className="timeline-place">Provincial Excellent Student Competition · High school team</p>
              <p>Represented my school in grades 11 and 12, solving problems in C++ with divide and conquer, greedy algorithms and two pointers.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
