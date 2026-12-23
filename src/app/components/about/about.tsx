import "./about.css";
import Image from "next/image";

const skills = [
  ["Languages", "Java, Python, TypeScript, JavaScript, SQL, Scala"],
  ["Backend", "Spring Boot, NestJS, FastAPI, Node.js, REST APIs, Microservices"],
  ["Frontend", "React, Next.js"],
  ["Data & Databases", "PostgreSQL, DynamoDB, Apache Spark, Apache Flink"],
  ["Cloud & DevOps", "AWS, Docker, CI/CD, Git, Linux"],
  ["AI Engineering", "AI Agents, LangGraph, RAG, Embeddings, Prompt Engineering, Evaluation, Guardrails"],
  ["Testing", "Unit Testing, Integration Testing, JUnit, JaCoCo"],
];

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-heading">
      <h2 id="about-heading">About</h2>

      <div className="about-grid">
        <Image
          src="/profile.webp"
          alt="Cao Minh Nguyen"
          width={880}
          height={992}
          className="about-photo"
        />

        <div>
          <p className="about-lead">
            I enjoy building software that solves real-world problems, with a
            focus on reliability, maintainability and user experience.
          </p>

          <div className="about-more">
            <p>
              I graduated cum laude from TU Delft with a BSc in Computer Science
              and Engineering. Through four software engineering internships at
              RET, Dizconto and FPT Software, I&apos;ve built backend systems,
              migrated applications to microservices and developed cloud-based
              healthcare solutions.
            </p>

            <p>
              I&apos;m particularly interested in backend engineering,
              distributed systems and AI. My bachelor&apos;s thesis evaluated
              LLM-generated unit tests across 34 Java libraries, and I&apos;m now
              expanding my expertise in AI agents and evaluation through the
              Vingroup–VinUniversity Applied AI Training Program.
            </p>

            <p>
              As a Teaching Assistant at TU Delft, I also supported over 30
              students in developing distributed data-processing applications
              using Apache Spark and Flink.
            </p>

            <p>
              Having grown up in Vietnam and studied in the Netherlands, I
              enjoy working in international teams and learning from different
              perspectives. Outside of technology, I enjoy watching football,
              going to the gym and travelling.
            </p>
          </div>

          <h3>Skills</h3>

          <dl className="skills">
            {skills.map(([group, list]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{list}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}