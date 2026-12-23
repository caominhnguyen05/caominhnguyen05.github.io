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
              Across <strong>four software internships</strong>, I&apos;ve worked on medical equipment
              and healthcare platforms at <strong>FPT Software</strong>, a business process dashboard
              at <strong>RET</strong>, Rotterdam&apos;s public transport operator, and ticketing and
              payments at <strong>Dizconto</strong>. I was also a teaching assistant for Big Data
              Processing at <strong>TU Delft</strong>.
            </p>
            <p>
              I&apos;m interested in backend development and in using AI to build and test software,
              which was the subject of my bachelor&apos;s thesis. I&apos;m now working on AI agents and
              evaluation in VinUniversity&apos;s Applied AI Training Program.
            </p>
            <p>
              I&apos;m looking for a <strong>graduate or junior software engineering role</strong> in
              the Netherlands or elsewhere in Europe.
            </p>
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href={profile.cv} target="_blank" rel="noopener noreferrer">
              View my CV
            </a>
            <a className="button button-outline" href={`mailto:${profile.email}`}>
              Email me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
