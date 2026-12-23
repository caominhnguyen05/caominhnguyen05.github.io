import "./contact.css";
import { profile } from "../../data/profile";

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="container contact-inner">
        {/* The three tracks arrive from the page above and meet at one last stop. */}
        <svg className="contact-tracks" viewBox="0 0 48 190" aria-hidden="true">
          <path stroke="var(--line-d)" d="M40 0 V70 L24 86 V160" />
          <path stroke="var(--line-a)" d="M8 0 V70 L24 86 V160" />
          <path stroke="var(--line-b)" d="M24 0 V160" />
          <circle cx="24" cy="162" r="18" />
        </svg>
        <h2 id="contact-heading">Next stop: your team?</h2>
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
