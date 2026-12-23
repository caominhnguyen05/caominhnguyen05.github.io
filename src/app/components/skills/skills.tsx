import "./skills.css";
import { skills } from "../../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <h2 id="skills-heading">Skills</h2>
      <dl className="skills">
        {skills.map(([group, list]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>{list}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
