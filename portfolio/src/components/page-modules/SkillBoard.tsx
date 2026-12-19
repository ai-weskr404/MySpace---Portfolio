import { profile } from "../../data/profile";

const skillGroups = [
  {
    title: "Programming",
    items: ["Python", "C++", "Java", "TypeScript"],
  },
  {
    title: "Front-end",
    items: ["React", "HTML", "CSS", "Responsive layouts"],
  },
  {
    title: "Tools and Platforms",
    items: ["Git", "GitHub", "VS Code", "Vercel"],
  },
  {
    title: "Engineering Workflow",
    items: [
      "Agile development",
      "Project coordination",
      "Prompt engineering",
      "AI-assisted development",
    ],
  },
];

export default function SkillBoard() {
  return (
    <article className="skill-board" id="skills">
      <header className="skill-board-header">
        {profile.shortName}'s Skills
      </header>

      <div className="skill-board-intro">
        <h1>Technical Skills and Working Style</h1>

        <p>
          These are the technologies, workflows, and strengths I am currently
          developing as a Software Engineering student.
        </p>
      </div>

      <div className="skill-groups">
        {skillGroups.map((group) => (
          <section className="skill-group" key={group.title}>
            <h2>{group.title}</h2>

            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="skill-note">
        <h2>How I Work</h2>

        <p>
          I use structured planning, incremental development, testing,
          documentation, and review. When using AI-assisted tools, I evaluate
          the output before applying it to the project.
        </p>
      </section>
    </article>
  );
}