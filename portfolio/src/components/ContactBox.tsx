import { contactActions, profile } from "../data/profile";

export default function ContactBox() {
  return (
    <section className="box-blue" id="contact">
      <div className="box-blue-header">
        Contacting {profile.shortName}
      </div>

      <div className="contact-grid">
        {contactActions.map((action) => (
          <a
            className="contact-action"
            href={action.href}
            key={action.label}
            target={action.external ? "_blank" : undefined}
            rel={action.external ? "noopener noreferrer" : undefined}
          >
            <img
              src={action.icon}
              alt=""
              width="16"
              height="16"
            />
            <span>{action.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}