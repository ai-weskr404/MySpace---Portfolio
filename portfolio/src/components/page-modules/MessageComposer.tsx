import { useState, type FormEvent } from "react";

const recipientEmail = "rfnadales@fit.edu.ph";

export default function MessageComposer() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const senderName = String(formData.get("name") ?? "");
    const senderEmail = String(formData.get("email") ?? "");
    const subject = String(formData.get("subject") ?? "");
    const message = String(formData.get("message") ?? "");

    const emailBody = [
      `Name: ${senderName}`,
      `Email: ${senderEmail}`,
      "",
      message,
    ].join("\n");

    const mailtoUrl =
      `mailto:${recipientEmail}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(emailBody)}`;

    setSubmitted(true);
    window.location.href = mailtoUrl;
  }

  return (
    <article className="message-page" id="contact">
      <header className="message-page-header">
        Send a Message to Russel
      </header>

      <div className="message-page-intro">
        <h1>Contact Me</h1>

        <p>
          If you are part of a Talent Acquisition team, a recruiter, or a
          professional interested in connecting, you may send me a message
          through the form below.
        </p>

        <p className="message-note">
          Submitting the form will open your default email application.
        </p>
      </div>

      <form className="message-composer" onSubmit={handleSubmit}>
        <label htmlFor="contact-name">Your name</label>
        <input id="contact-name" name="name" type="text" required />

        <label htmlFor="contact-email">Your email</label>
        <input id="contact-email" name="email" type="email" required />

        <label htmlFor="contact-subject">Subject</label>
        <input id="contact-subject" name="subject" type="text" required />

        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" rows={8} required />

        <button type="submit">Send Message</button>

        {submitted && (
          <p className="message-status">
            Your email application should open shortly.
          </p>
        )}
      </form>

      <section className="network-directory">
        <h2>Find Me Elsewhere</h2>

        <p>
          <a
            href="https://www.linkedin.com/in/russel-rome-nadales-a15940381/"
            target="_blank"
            rel="noopener noreferrer"
          >
            View LinkedIn
          </a>
        </p>

        <p>
          <a
            href="https://github.com/ai-weskr404"
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub
          </a>
        </p>

        <p>
          <a href={`mailto:${recipientEmail}`}>Email Me Directly</a>
        </p>
      </section>
    </article>
  );
}