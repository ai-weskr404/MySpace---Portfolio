import { profile } from "../../data/profile";

const profileFacts = [
  {
    label: "Program",
    value: profile.title,
  },
  {
    label: "School",
    value: profile.school,
  },
  {
    label: "Location",
    value: profile.location,
  },
  {
    label: "Availability",
    value: profile.availability,
  },
  {
    label: "Current goal",
    value: "Software engineering internship",
  },
];

export default function ProfileSheet() {
  return (
    <article className="profile-sheet" id="about">
      <header className="profile-sheet-header">
        {profile.shortName}'s Extended Profile
      </header>

      <div className="profile-sheet-intro">
        <h1>About me</h1>

        <p>
          I am a Computer Science student specializing in Software Engineering
          at FEU Institute of Technology. I enjoy turning ideas into practical
          software and exploring how thoughtful interfaces and structured
          workflows can improve the way products are built.
        </p>

        <p>
          I am especially interested in front-end development, software
          engineering fundamentals, project coordination, and responsible
          AI-assisted development.
        </p>
      </div>

      <dl className="profile-facts">
        {profileFacts.map((fact) => (
          <div className="profile-fact" key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <section className="profile-story">
        <h2>What I bring</h2>

        <p>
          Adaptability, critical thinking, problem solving, project
          coordination, software development fundamentals, and a willingness
          to learn from feedback.
        </p>
      </section>

      <section className="meet-section">
        <h2>Who I'd Like to Meet</h2>

        <p>
          I would like to meet software engineers, mentors, and teams who value
          collaboration, thoughtful development, continuous learning, and
          practical solutions.
        </p>
      </section>

      <footer className="profile-sheet-footer">
        Profile last updated: December 2026
      </footer>
    </article>
  );
}