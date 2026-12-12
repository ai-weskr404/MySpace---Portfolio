import { contactActions, profile } from "../data/profile";

export default function ContactPage() {
  return (
    <section className="box-blue" id="contact">
      <div className="box-blue-header">Contact {profile.shortName}</div>
      <div className="contact-grid">
        {contactActions.map((action) => (
          <a
            key={action.label}
            className="contact-action"
            href={action.href}
            target={action.external ? "_blank" : undefined}
            rel={action.external ? "noopener noreferrer" : undefined}
          >
            <img src={action.icon} alt="" aria-hidden="true" />
            <span>{action.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
