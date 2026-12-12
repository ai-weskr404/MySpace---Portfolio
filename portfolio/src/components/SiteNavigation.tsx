const navigationItems = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Resume", "/assets/resume.pdf"],
  ["Blog", "#blog"],
  ["Contact", "#contact"],
] as const;

export default function SiteNavigation() {
  return (
    <>
      <nav className="navbar" aria-label="Main navigation">
        {navigationItems.map(([label, href], index) => (
          <span key={label}>
            <a href={href}>{label}</a>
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