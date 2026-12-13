import { Link } from "react-router-dom";

type FooterLink = {
  label: string;
  to: string;
  external?: boolean;
};

const footerLinks: FooterLink[] = [
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Skills", to: "/skills" },
  { label: "Resume", to: "/resume" },
  { label: "Blog", to: "/blog" },
  { label: "Contact MySpace.com", to: "/contact" },
  {
    label: "GitHub",
    to: "https://github.com/ai-weskr404",
    external: true,
  },
  {
    label: "LinkedIn",
    to: "https://www.linkedin.com/in/russel-rome-nadales/",
    external: true,
  },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <nav className="footer-links" aria-label="Footer navigation">
          {footerLinks.map((link, index) => (
            <span key={link.label}>
              {link.external ? (
                <a
                  href={link.to}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              ) : (
                <Link to={link.to}>{link.label}</Link>
              )}

              {index < footerLinks.length - 1 && (
                <span className="footer-separator"> | </span>
              )}
            </span>
          ))}
        </nav>

        <p className="footer-copyright">
          © 2026 MySpace.com. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}