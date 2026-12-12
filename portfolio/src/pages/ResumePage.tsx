const resumeHref = "/assets/[RESUME] - RUSSEL ROME NADALES.pdf";

export default function ResumePage() {
  return (
    <section className="box-orange" id="resume">
      <div className="box-orange-header">Resume</div>
      <div className="blurb-content">
        <p>
          Download my latest resume{" "}
          <a href={resumeHref} target="_blank" rel="noopener noreferrer">
            here
          </a>
          .
        </p>
      </div>
    </section>
  );
}
