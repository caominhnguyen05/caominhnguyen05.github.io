import "./projects.css";
import Image from "next/image";
import { featuredProjects, moreProjects } from "../../data/projects";
import type { ProjectLink, ResultChart } from "../../types";
import Emphasis from "../emphasis";
import Stop from "../track/stop";

function Links({ links, title }: { links: ProjectLink[]; title: string }) {
  if (!links.length) return null;
  return (
    <p className="project-links">
      {links.map(({ label, href }) => (
        <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${title}`}>
          {label}
        </a>
      ))}
    </p>
  );
}

function Chart({ chart }: { chart: ResultChart }) {
  return (
    <figure className="chart">
      <figcaption>{chart.title}</figcaption>
      <dl>
        {chart.bars.map((bar) => (
          <div key={bar.label}>
            <dt>{bar.label}</dt>
            <dd>
              <span className="chart-plot" aria-hidden="true">
                <span className={bar.highlight ? "chart-bar chart-bar--main" : "chart-bar"} style={{ width: `${bar.value}%` }} />
              </span>
              <span className="chart-value">{bar.display}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p>{chart.note}</p>
    </figure>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Projects</h2>
      {featuredProjects.map((project) => (
        <article className="feature" id={project.id} key={project.id} data-lines={project.lines.join(" ")}>
          <Stop lines={project.lines} />
          <div>
            <h3>{project.title}</h3>
            <p className="stop-meta">{project.period}</p>
            <p className="feature-summary">{project.summary}</p>
            <ul className="points">
              {project.points?.map((point) => <li key={point}><Emphasis text={point} /></li>)}
            </ul>
            <p className="stack">{project.stack.join(", ")}</p>
            <Links links={project.links} title={project.title} />
          </div>
          {project.image && (
            <figure className="shot">
              <Image src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} />
              <figcaption>{project.image.caption}</figcaption>
            </figure>
          )}
          {project.chart && <Chart chart={project.chart} />}
        </article>
      ))}
      {moreProjects.map((project) => (
        <article className="stop-row" id={project.id} key={project.id} data-lines={project.lines.join(" ")}>
          <Stop lines={project.lines} />
          <header>
            <h3>{project.title}</h3>
            <p className="stop-meta">{project.period}</p>
          </header>
          <div>
            <p className="row-summary">{project.summary}</p>
            <p className="stack">{project.stack.join(", ")}</p>
            <Links links={project.links} title={project.title} />
          </div>
        </article>
      ))}
    </section>
  );
}
