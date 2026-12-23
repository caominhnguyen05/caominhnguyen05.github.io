import { education } from "../../data/education";
import Stop from "../track/stop";

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <h2 id="education-heading">Education</h2>
      {education.map((item) => (
        <article className="stop-row" id={item.id} key={item.id} data-lines={item.lines.join(" ") || undefined}>
          <Stop lines={item.lines} />
          <header>
            <h3>{item.degree}</h3>
            <p className="stop-org">
              <a href={item.website} target="_blank" rel="noopener noreferrer">{item.institution}</a>
            </p>
            <p className="stop-meta">{item.period}</p>
          </header>
          <div className="points">
            {item.result && <p><strong>{item.result}</strong></p>}
            {item.details.map((detail) => <p key={detail}>{detail}</p>)}
          </div>
        </article>
      ))}
    </section>
  );
}
