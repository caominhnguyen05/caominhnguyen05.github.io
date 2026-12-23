import "./intro.css";
import Image from "next/image";
import { profile } from "../../data/profile";

export default function Intro() {
  return (
    <section id="intro" className="hero" aria-labelledby="intro-heading">
      <div className="container hero-inner">
        {/* The line down the page starts here and ends at the contact section. */}
        <span className="hero-line" aria-hidden="true" />

        <div className="hero-head">
          <h1 id="intro-heading">
            Hi, I&apos;m <span className="hero-name">Cao Minh Nguyen</span>
          </h1>
          <p className="hero-role">AI Engineer Intern @ Vinsmart Future</p>
        </div>

        <p className="hero-lead">
          I&apos;m a Computer Science graduate from TU Delft, with experience
          building reliable backend systems, full-stack web applications with
          AI workflows, and cloud-based services.
        </p>

        <div className="hero-actions">
          <a
            className="button button-primary"
            href={profile.cv}
            target="_blank"
            rel="noopener noreferrer"
          >
            View my CV
          </a>

          <a className="button button-outline" href="#projects">
            My projects
          </a>
        </div>

        <div className="hero-more">
          <p>
            Through four software engineering internships at{" "}
            <strong>RET, Dizconto and FPT Software</strong>, I&apos;ve
            contributed to production software across public transport,
            ticketing and healthcare.
          </p>

          <p>
            I&apos;m particularly interested in backend engineering, distributed
            systems and AI.
          </p>
        </div>

        <Image
          src="/profile.webp"
          alt="Cao Minh Nguyen"
          width={880}
          height={992}
          className="hero-photo"
          priority
        />
      </div>
    </section>
  );
}
