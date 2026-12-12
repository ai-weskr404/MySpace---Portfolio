import { NavLink } from "react-router-dom";

const navigationItems = [
  { label: "Home", to: "/", end: true },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Skills", to: "/skills" },
  { label: "Resume", to: "/resume" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export default function SiteNavigation() {
  return (
    <>
      <nav className="navbar" aria-label="Main navigation">
        {navigationItems.map((item, index) => (
          <span key={item.label}>
            <NavLink to={item.to} end={item.end}>{item.label}</NavLink>
            {index < navigationItems.length - 1 && " | "}
          </span>
        ))}
      </nav>

      <div
        className="construction-marquee"
        role="status"
        aria-label="Portfolio construction notice"
      >
        <div className="construction-marquee-track">
          <span>This profile is under construction — building something worth staying for.</span>
          <span aria-hidden="true">This profile is under construction — building something worth staying for.</span>
          <span aria-hidden="true">This profile is under construction — building something worth staying for.</span>
          <span aria-hidden="true">This profile is under construction — building something worth staying for.</span>
        </div>
      </div>
    </>
  );
}