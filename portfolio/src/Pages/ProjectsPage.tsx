import { projects } from "../data/project";

export default function ProjectsPage() {
  return (
    <section className="box-blue" id="projects">
      <div className="box-blue-header">Featured Projects</div>
      <div className="top8-grid">
        {projects.map((project, index) => (
          <article className="friend-card project-card" key={project.name}>
            <a href={project.href} aria-label={`Open ${project.name}`}>
              <div className="friend-placeholder">
                P{String(index + 1).padStart(2, "0")}
              </div>
              <strong>{project.name}</strong>
            </a>
            <p>{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
