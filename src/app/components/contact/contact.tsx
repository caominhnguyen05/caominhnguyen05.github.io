import "./contact.css";
import { profile } from "../../data/profile";

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="container contact-inner">
        {/* The line down the page ends here. */}
        <span className="contact-line" aria-hidden="true" />
        <h2 id="contact-heading">Let&apos;s connect</h2>
        <p>
          I&apos;m looking for a graduate or junior software engineering role in the Netherlands
          or elsewhere in Europe. Email is the quickest way to reach me.
        </p>
        <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="contact-links">
          <a className="button button-primary" href={profile.cv} target="_blank" rel="noopener noreferrer">View my CV</a>
          <a className="button button-outline" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="button button-outline" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    </section>
  );
}
