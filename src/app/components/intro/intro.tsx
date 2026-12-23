import "./intro.css";
import { profile } from "../../data/profile";

export default function Intro() {
  return (
    <section id="intro" className="hero" aria-labelledby="intro-heading">
      <div className="container">
        <h1 id="intro-heading">
          Hi, I&apos;m <span className="hero-name">Cao Minh Nguyen</span>
        </h1>

        <div className="hero-inner">
          <p className="hero-lead">
            I&apos;m a Computer Science graduate from TU Delft, with experience
            building reliable backend systems, full-stack web applications with
            AI workflows, and cloud-based services.
          </p>

          <div className="hero-more">
            <p>
              Through four software engineering internships at{" "}
              <strong>RET, Dizconto and FPT Software</strong>, I&apos;ve
              contributed to production software across public transport,
              ticketing and healthcare.
            </p>

            <p>
              I&apos;m currently looking for a{" "}
              <strong>
                graduate or junior software engineering role in the Netherlands
              </strong>
              , with a particular interest in backend engineering, distributed
              systems and AI.
            </p>
          </div>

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
        </div>
      </div>
    </section>
  );
}