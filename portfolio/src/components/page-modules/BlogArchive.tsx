import addIcon from "famfamfam-silk/dist/png/add.png";
import starIcon from "famfamfam-silk/dist/png/star.png";
import clockIcon from "famfamfam-silk/dist/png/clock.png";
import worldIcon from "famfamfam-silk/dist/png/world.png";
import feedIcon from "famfamfam-silk/dist/png/feed.png";

type BlogPost = {
  id: string;
  date: string;
  author: string;
  comments: number;
  kudos: number;
  category: string;
  title: string;
  excerpt: string;
};

const blogPosts: BlogPost[] = [
  {
    id: "building-russelspace",
    date: "December 18, 2026",
    author: "Russel",
    comments: 0,
    kudos: 0,
    category: "Software Engineering",
    title: "Building RusselSpace with React",
    excerpt:
      "A look at how I recreated the visual language of early social-profile websites using React, TypeScript, and CSS.",
  },
  {
    id: "responsible-ai-development",
    date: "December 15, 2026",
    author: "Russel",
    comments: 0,
    kudos: 0,
    category: "AI-Assisted Development",
    title: "Reviewing AI-Assisted Development",
    excerpt:
      "AI tools can help with planning and implementation, but the developer still needs to review, test, and question the output.",
  },
  {
    id: "learning-through-projects",
    date: "December 10, 2026",
    author: "Russel",
    comments: 0,
    kudos: 0,
    category: "Student Developer Notes",
    title: "Learning Through Projects",
    excerpt:
      "Projects help transform software engineering concepts into practical experience through iteration, feedback, and problem solving.",
  },
];

const categories = [
  "Art and Photography",
  "Automotive",
  "Blogging",
  "Books and Stories",
  "Dreams and the Supernatural",
  "Fashion, Style, Shopping",
  "Food and Restaurants",
  "Friends",
  "Games",
  "Goals, Plans, Hopes",
  "Jobs, Work, Careers",
  "Life",
  "Movies, TV, Celebrities",
  "Music",
  "News and Politics",
];

export default function BlogArchive() {
  return (
    <main className="blog-page-layout" id="blog">
      <aside className="blog-sidebar" aria-label="Blog navigation">
        <a className="blog-new-entry" href="#blog-list">
          {/* <img src={addIcon} alt="" /> */}
          <span>Read Latest Entry</span>
        </a>

        <section className="blog-sidebar-section">
          <h2>View:</h2>

          <nav className="blog-view-links">
            <a href="#top-entries">
              <img src={starIcon} alt="" />
              <span>Top Entries</span>
            </a>

            <a href="#recent-entries">
              <img src={clockIcon} alt="" />
              <span>Recent Entries</span>
            </a>

            <a href="#subscriptions">
              <img src={worldIcon} alt="" />
              <span>Subscriptions</span>
            </a>
          </nav>
        </section>

        <section className="blog-sidebar-section">
          <h2>Categories:</h2>

          <nav className="blog-category-links">
            {categories.map((category) => (
              <a href="#blog-list" key={category}>
                {category}
              </a>
            ))}
          </nav>
        </section>
      </aside>

      <section className="blog-content">
        <h1>Blogs</h1>

        <section className="blog-featured">
          <h2>RusselSpace Updates &amp; more</h2>
          <a href="#top-entries"> Read Blog Entry</a>
        </section>

        <div className="blog-section-heading" id="top-entries">
          <h2>Top Blog Entries</h2>

          <a
            className="blog-feed-icon"
            href="mailto:rfnadales@fit.edu.ph?subject=Subscribe%20to%20RusselSpace%20Blog"
            aria-label="Subscribe to blog"
          >
            <img src={feedIcon} alt="" />
          </a>
        </div>

        <div className="blog-entry-list" id="blog-list">
          {blogPosts.map((post, index) => (
            <article
              className="blog-entry-card"
              id={index === 0 ? "recent-entries" : post.id}
              key={post.id}
            >
              <p className="blog-entry-meta">
                <span className="blog-meta-black">
                  {post.date} — by
                </span>

                <span className="blog-meta-blue">
                  {" "}
                  {post.author}
                  — {post.comments} Comments —
                </span>

                <span className="blog-meta-black">
                  {" "}
                  {post.kudos} Kudos
                </span>
              </p>

              <h3>{post.title}</h3>

              <p className="blog-entry-category">
                Category: {post.category}
              </p>

              <p className="blog-entry-excerpt">
                {post.excerpt}{" "}
                <a href={`#${post.id}`}>Continue Reading</a>
              </p>

              <a href={`#${post.id}`}>View Blog Entry</a>
            </article>
          ))}
        </div>

        <section className="blog-subscriptions" id="subscriptions">
          <h2>Subscribe to this Blog</h2>

          <p>
            <a href="mailto:rfnadales@fit.edu.ph?subject=Subscribe%20to%20RusselSpace%20Blog">
              Email me to request blog updates
            </a>
          </p>
        </section>
      </section>
    </main>
  );
}