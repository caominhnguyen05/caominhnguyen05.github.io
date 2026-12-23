import "./intro.css";
import { profile } from "../../data/profile";

export default function Intro() {
  return (
    <section id="intro" className="hero" aria-labelledby="intro-heading">
      <div className="container">
        <h1 id="intro-heading">Hi, I&apos;m <span className="hero-name">Cao Minh Nguyen</span></h1>
        <div className="hero-inner">
          <p className="hero-lead">
            TU Delft Computer Science graduate, cum&nbsp;laude, with experience building backend
            systems and web applications in Java, Python, TypeScript and AWS.
          </p>
          <div className="hero-more">
            <p>
              I&apos;ve done <strong>four software internships</strong>, including at{" "}
              <strong>FPT Software</strong> and <strong>RET</strong>, Rotterdam&apos;s public
              transport operator.
            </p>
            <p>
              I&apos;m looking for a <strong>graduate or junior software engineering role</strong> in
              the Netherlands or elsewhere in Europe, with an interest in backend development and AI.
            </p>
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href={profile.cv} target="_blank" rel="noopener noreferrer">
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
