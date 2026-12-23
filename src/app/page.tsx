import Navbar from "./components/nav-bar/nav-bar";
import Intro from "./components/intro/intro";
import Track from "./components/track/track";
import Experience from "./components/experience/experience";
import Projects from "./components/projects/projects";
import Skills from "./components/skills/skills";
import About from "./components/about/about";
import Education from "./components/education/education";
import Contact from "./components/contact/contact";
import Footer from "./components/footer/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Intro />
        <Track>
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
        </Track>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
