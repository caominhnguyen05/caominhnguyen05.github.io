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
            I like building software that makes someone&apos;s work easier. At RET, that meant
            replacing spreadsheets and hand-drawn diagrams with a dashboard, and improving it each
            week with feedback from the people it was for.
          </p>
          <div className="about-more">
            <p>
              Since then I&apos;ve worked on quite different products. At Dizconto, I helped move
              ticketing to microservices and kept orders correct when a payment failed. At FPT
              Software, I worked on an app that gives patients quick feedback on their speech
              exercises, and later on alerts for medical equipment.
            </p>
            <p>
              My bachelor&apos;s thesis looked at how well AI can write unit tests, and it showed me
              how much AI output depends on careful checking. I&apos;m exploring that further by
              building and evaluating AI agents in VinUniversity&apos;s training program.
            </p>
            <p>
              I also enjoy teaching. Since 2024 I&apos;ve tutored 15 students in Mathematics and
              Computer Science, and I built a revision website to help them prepare for exams. At
              TU Delft, I helped more than 30 students with their Big Data Processing assignments.
            </p>
            <p>
              I grew up in Vietnam and moved to Delft for my degree. Outside work I watch
              football, go to the gym, and travel to places I haven&apos;t been.
            </p>
          </div>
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
