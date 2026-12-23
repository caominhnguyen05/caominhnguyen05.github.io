import "./intro.css";
import { profile } from "../../data/profile";
import RouteMap from "../route-map/route-map";

export default function Intro() {
  return (
    <section id="intro" className="hero" aria-labelledby="intro-heading">
      <div className="container hero-inner">
        <div>
          <h1 id="intro-heading">Cao Minh Nguyen</h1>
          <p className="hero-role">
            Backend software engineer and TU Delft Computer Science graduate, cum laude
          </p>
        </div>
        <div className="hero-side">
          <p>
            I&apos;ve built APIs for medical equipment, public transport, healthcare and
            ticketing across four internships. I&apos;m looking for a graduate or junior role
            in the Netherlands or elsewhere in Europe.
          </p>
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
      <RouteMap />
    </section>
  );
}
