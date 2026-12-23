import "./experience.css";
import { experiences } from "../../data/experiences";
import Emphasis from "../emphasis";
import Stop from "../track/stop";

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <h2 id="experience-heading">Experience</h2>
      {experiences.map((job) => (
        <article className="stop-row" id={job.id} key={job.id}>
          <Stop />
          <header>
            <h3>{job.role}</h3>
            <p className="stop-org">
              {job.companyUrl
                ? <a href={job.companyUrl} target="_blank" rel="noopener noreferrer">{job.company}</a>
                : job.company}
            </p>
            <p className="stop-meta">{job.period}<br />{job.location}</p>
          </header>
          {job.points.length > 0 && (
            <div>
              <ul className="points">
                {job.points.map((point) => <li key={point}><Emphasis text={point} /></li>)}
              </ul>
              <p className="stack">{job.stack.join(", ")}</p>
            </div>
          )}
        </article>
      ))}
    </section>
  );
}
