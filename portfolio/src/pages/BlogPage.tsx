import { profile } from "../data/profile";

export default function BlogPage() {
  return (
    <section className="blog-section" id="blog">
      <p>
        <strong>{profile.shortName}'s Latest Development Log</strong>
      </p>
      <p>
        Building a retro portfolio with React and TypeScript (
        <a href="#about"> view more</a>)
      </p>
    </section>
  );
}
