import { projects } from "../../data/project";

export default function ProjectGallery() {
  return (
    <article className="project-gallery" id="projects">
      <header className="project-gallery-header">
        Russel's Project Gallery
      </header>

      <div className="project-gallery-intro">
        <h1>Featured Projects</h1>

        <p>
          A collection of academic, technical, and experimental projects that
          demonstrate my software engineering interests.
        </p>
      </div>

      <div className="project-list">
        {projects.map((project, index) => (
          <article className="project-entry" key={project.name}>
            <div className="project-thumbnail" aria-hidden="true">
              P{String(index + 1).padStart(2, "0")}
            </div>

            <div className="project-details">
              <h2>{project.name}</h2>

              <p className="project-status">
                Status: Featured project
              </p>

              <p>{project.description}</p>

              <p className="project-tools">
                Documentation, implementation, testing, and presentation
              </p>

              <a className="project-link" href={project.href}>
                View Project
              </a>
            </div>
          </article>
        ))}
      </div>

      <footer className="project-gallery-footer">
        More projects will be added as they are completed.
      </footer>
    </article>
  );
}