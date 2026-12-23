import "./about.css";
import Image from "next/image";

const skills = [
  ["Languages", "Java, Python, TypeScript, JavaScript, SQL, Scala"],
  ["Backend", "Spring Boot, NestJS, Node.js, FastAPI, REST APIs, microservices"],
  ["Data", "PostgreSQL, DynamoDB, Apache Spark, Apache Flink"],
  ["Cloud and tools", "AWS, Docker, CI/CD, Git, Linux"],
  ["AI", "Agents, RAG, embeddings, evaluation, guardrails"],
  ["Frontend", "React, Next.js"],
  ["Spoken", "English (IELTS 7.5), Vietnamese (native)"],
];

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-heading">
      <h2 id="about-heading">About</h2>
      <div className="about-grid">
        <Image src="/profile.webp" alt="Cao Minh Nguyen" width={880} height={992} className="about-photo" />
        <div>
          <p className="about-lead">
            I like backend work where correctness matters: payments that fail halfway, alerts
            that must arrive, and AI output that has to be checked before anyone relies on it.
          </p>
          <p className="about-more">
            I grew up in Vietnam and moved to Delft for my degree. Outside work I watch
            football, go to the gym, and travel to places I haven&apos;t been.
          </p>
          <h3>Skills</h3>
          <dl className="skills">
            {skills.map(([group, list]) => (
              <div key={group}><dt>{group}</dt><dd>{list}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
