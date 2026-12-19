import { profile } from "../../data/profile";

const resumeHref = "/assets/[RESUME] - RUSSEL ROME NADALES.pdf";

export default function ResumeBulletin() {
  return (
    <article className="resume-bulletin" id="resume">
      <header className="resume-bulletin-header">
        {profile.shortName}'s Internship Bulletin
      </header>

      <div className="bulletin-meta">
        <span>Posted: December 2026</span>
        <span>Category: Internship</span>
      </div>

      <div className="bulletin-body">
        <h1>Seeking a Software Engineering Internship</h1>

        <p>
          I am a fourth-year Bachelor of Science in Computer Science student
          specializing in Software Engineering at FEU Institute of Technology.
        </p>

        <p>
          I am looking for an opportunity where I can apply my technical
          foundation, contribute to real projects, and continue learning from
          experienced professionals.
        </p>

        <dl className="resume-facts">
          <div>
            <dt>Required internship hours</dt>
            <dd>520 hours</dd>
          </div>

          <div>
            <dt>Preferred availability</dt>
            <dd>January 4, 2027</dd>
          </div>

          <div>
            <dt>Program</dt>
            <dd>{profile.title}</dd>
          </div>

          <div>
            <dt>Current status</dt>
            <dd>{profile.availability}</dd>
          </div>
        </dl>

        <div className="resume-actions">
          <a
            className="resume-button"
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open Resume
          </a>

          <a className="resume-button secondary" href={resumeHref} download>
            Download Resume
          </a>
        </div>
      </div>

      <footer className="resume-bulletin-footer">
        Thank you for viewing my internship bulletin.
      </footer>
    </article>
  );
}