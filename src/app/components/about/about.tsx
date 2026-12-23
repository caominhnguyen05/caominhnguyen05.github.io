import "./about.css";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <h2 id="about-heading">About</h2>

      <div className="about-grid">
        <p className="about-lead">
          I enjoy building software that solves real-world problems, with a
          focus on reliability, maintainability and user experience.
        </p>

        <div className="about-more">
          <p>
            My bachelor&apos;s thesis evaluated LLM-generated unit tests across
            34 Java libraries, and I&apos;m now expanding my expertise in AI
            agents and evaluation through the Vingroup–VinUniversity Applied AI
            Training Program.
          </p>

          <p>
            Having grown up in Vietnam and studied in the Netherlands, I enjoy
            working in international teams and learning from different
            perspectives. Outside of technology, I enjoy watching football,
            going to the gym and travelling.
          </p>
        </div>
      </div>
    </section>
  );
}
