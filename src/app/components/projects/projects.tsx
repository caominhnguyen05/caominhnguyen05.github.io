import "./projects.css";
import Image from "next/image";
import { FiChevronDown } from "react-icons/fi";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { projects } from "../../data/projects";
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

function Picture({ image, thumbnail }: { image: Project["image"]; thumbnail?: boolean }) {
  return (
    <div className={image.width / image.height < 1.3 ? "shot-frame shot-frame--window" : "shot-frame"}>
      <Image
        src={thumbnail ? image.src.replace("/projects/", "/projects/thumbs/") : image.src}
        alt={thumbnail ? "" : image.alt}
        width={image.width}
        height={image.height}
      />
    </div>
  );
}

/** Closed, a project shows what it is, its main result and its stack. Opening it adds the rest below. */
function ProjectEntry({ project }: { project: Project }) {
  const { image } = project;
  return (
    <AccordionItem value={project.id} asChild>
      <article className="project" id={project.id}>
        <Stop />
        <div className="project-row">
          <div>
            <AccordionTrigger className="project-trigger">
              {project.title}
              <span className="project-toggle" aria-hidden="true">
                <span className="when-closed">Details</span>
                <span className="when-open">Hide</span>
                <FiChevronDown />
              </span>
            </AccordionTrigger>
            <p className="stop-meta">{project.period}</p>
            <p className="project-summary">{project.summary}</p>
            {project.result && <p className="project-result">{project.result}</p>}
            <p className="project-stack">
              <span className="languages">
                {project.languages.map((language) => <span key={language}>{language}</span>)}
              </span>
              <span>{project.tools[0][1]}</span>
            </p>
          </div>
          <div className="project-thumb"><Picture image={image} thumbnail /></div>
        </div>
        <AccordionContent className="project-panel">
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
          <div className="project-media">
            <figure className="shot">
              <Picture image={image} />
              {image.caption && <figcaption>{image.caption}</figcaption>}
            </figure>
            {project.chart && <Chart chart={project.chart} />}
          </div>
        </AccordionContent>
      </article>
    </AccordionItem>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Projects</h2>
      <Accordion type="multiple">
        {projects.map((project) => <ProjectEntry key={project.id} project={project} />)}
      </Accordion>
    </section>
  );
}
