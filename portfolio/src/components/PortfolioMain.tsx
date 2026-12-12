import { profile } from "../data/profile";
import { projects } from "../data/project";

export default function PortfolioMain() {
  return (
    <section className="right-col">
      <section className="extended-network" id="home">
        {profile.shortName} is in your professional network
      </section>

      <section className="blog-section" id="blog">
        <p>
          <strong>{profile.shortName}'s Latest Development Log</strong>{" "}
          [<a href="#contact">Contact me</a>]
        </p>
        <p>
          Building a retro portfolio with React and TypeScript ( <a href="#about">view more</a> )
        </p>
        <p>
          [<a href="#projects">View All Projects</a>]
        </p>
      </section>

      <section className="box-orange" id="about">
        <div className="box-orange-header">{profile.shortName}'s Blurbs</div>
        <div className="blurb-content">
          <div className="blurb-subhead">About me:</div>
          <p>
            I am a Computer Science student specializing in Software Engineering at FEU
            Institute of Technology. I enjoy turning ideas into practical software and
            exploring how thoughtful interfaces, structured workflows, and AI-assisted
            development can improve the way products are built.
          </p>

          <div className="blurb-subhead">What I bring:</div>
          <p>
            Adaptability, critical thinking, project coordination, software development
            fundamentals, and a willingness to learn from feedback.
          </p>
        </div>
      </section>

      <section className="box-blue" id="projects">
        <div className="box-blue-header">{profile.shortName}'s Top 8 Projects</div>
        <p className="friend-count">
          Displaying <span>{projects.length}</span> featured projects
        </p>
        <div className="top8-grid">
          {projects.map((project, index) => (
            <article className="friend-card project-card" key={project.name}>
              <a href={project.href} aria-label={`Open ${project.name}`}>
                <div className="friend-placeholder">P{String(index + 1).padStart(2, "0")}</div>
                <strong>{project.name}</strong>
              </a>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="box-orange contact-note">
        <div className="box-orange-header">Interested in working together?</div>
        <div className="blurb-content">
          <p>
            I am currently preparing for a software engineering internship. You can reach
            me through the contact links on this page or connect with me through my
            professional profiles.
          </p>
        </div>
      </section>
    </section>
  );
}