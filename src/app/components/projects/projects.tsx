import "./projects.css";
import Image from "next/image";
import { featuredProjects, moreProjects } from "../../data/projects";
import type { Project, ResultChart } from "../../types";
import Emphasis from "../emphasis";
import Stop from "../track/stop";

function BuiltWith({ project }: { project: Project }) {
  return (
    <dl className="built-with" aria-label="Built with">
      <div>
        <dt>{project.languages.length > 1 ? "Languages" : "Language"}</dt>
        <dd className="languages">
          {project.languages.map((language) => <span key={language}>{language}</span>)}
        </dd>
      </div>
      {project.tools.map(([group, names]) => (
        <div key={group}><dt>{group}</dt><dd>{names}</dd></div>
      ))}
    </dl>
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

function ProjectEntry({ project, compact }: { project: Project; compact?: boolean }) {
  const { image } = project;
  return (
    <article className={compact ? "project project--compact" : "project"} id={project.id}>
      <Stop />
      <header className="project-head">
        <h3>{project.title}</h3>
        <p className="stop-meta">{project.period}</p>
        <p className="project-summary">{project.summary}</p>
      </header>
      <div className="project-media">
        <figure className="shot">
          <div className={image.width / image.height < 1.3 ? "shot-frame shot-frame--window" : "shot-frame"}>
            <Image src={image.src} alt={image.alt} width={image.width} height={image.height} />
          </div>
          {image.caption && <figcaption>{image.caption}</figcaption>}
        </figure>
        {project.chart && <Chart chart={project.chart} />}
      </div>
      <div className="project-body">
        <BuiltWith project={project} />
        {project.points && (
          <ul className="points">
            {project.points.map((point) => <li key={point}><Emphasis text={point} /></li>)}
          </ul>
        )}
        {project.links.length > 0 && (
          <p className="project-links">
            {project.links.map(({ label, href }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${project.title}`}>
                {label}
              </a>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Projects</h2>
      {featuredProjects.map((project) => <ProjectEntry key={project.id} project={project} />)}
      {moreProjects.map((project) => <ProjectEntry key={project.id} project={project} compact />)}
    </section>
  );
}
