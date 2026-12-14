import portfolio from "./data/en.json";
import common from "./data/common.json";
import profileImage from "./assets/profile.jpg";
import "./App.css";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiDuolingo } from "react-icons/si";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="nav-name">{portfolio.personal.name}</span>
        <span className="nav-title">{portfolio.personal.title}</span>
      </div>

      <div className="nav-links">
        <a href="#home">HOME</a>
        <a href="#about">ABOUT</a>
        <a href="#skills">SKILLS</a>
        <a href="#projects">PROJECTS</a>
        <a href="/portfolio/fa/" className="language-toggle">
          FA
          <span className="flag iran-flag">
            <i></i>
          </span> 
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="hero-subtitle">HEYA, I'M</p>

        <h1>{portfolio.personal.name}</h1>

        <h2>{portfolio.personal.title}</h2>

        <p className="hero-description">
          {portfolio.personal.description}
        </p>

        {/* Social Links */}
        <div className="social-links">
          <a
            href={common.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href={common.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a href={common.socials.duolingo} target="_blank" rel="noreferrer" title="Duolingo">
            <SiDuolingo />
          </a>

          <a
            href={`mailto:${common.socials.email}`}
            aria-label="Email"
            title="Email"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>

      <img
        src={profileImage}
        alt="Profile"
        className="profile-image"
      />
    </section>
  );
}

function About() {
  return (
    <section id="about">
      <h2 className="section-title">
        {portfolio.about.heading}
      </h2>

      <p>{portfolio.about.description}</p>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills">
      <h2 className="section-title">MY SKILLS</h2>

      <div className="skills-container">
        {common.skills.map((skill) => (
          <span className="skill" key={skill}>
            &gt; {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects">
      <h2 className="section-title">MY PROJECTS</h2>

      <div className="projects-container">
        {portfolio.projects.slice(0, 3).map((project) => (
          <article className="project-card" key={project.name}>
            <h3>{project.name}</h3>

            <p>{project.description}</p>

            <div className="technologies">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              VIEW PROJECT &gt;
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Languages() {
  return (
    <section id="languages">
      <h2 className="section-title">LANGUAGES</h2>

      <div className="languages-container">
        {portfolio.knownLanguages.map((language) => (
          <div className="language" key={language.name}>
            <span className="language-name">{language.name}</span>
            <span className="language-level">{language.level}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education">
      <h2 className="section-title">EDUCATION</h2>

      <div className="education-container">
        {portfolio.education.map((education, index) => (
          <div className="education-card" key={index}>
            <div className="education-date">
              {education.startDate} — {education.endDate}
            </div>

            <div className="education-content">
              <h3>{education.institution}</h3>
              <h4>{education.degree}</h4>
              <p>{education.field}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <p>© {new Date().getFullYear()} P4ranoidMarvin</p>

      <div className="footer-links">
        <a
          href={common.socials.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <FaGithub />
        </a>

        <a
          href={common.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <FaLinkedin />
        </a>

        <a href={common.socials.duolingo} target="_blank" rel="noreferrer" title="Duolingo">
          <SiDuolingo />
        </a>

        <a
          href={`mailto:${common.socials.email}`}
          aria-label="Email"
          title="Email"
        >
          <FaEnvelope />
        </a>
      </div>
    </footer>
  );
}

function App() {
  return (
    <main className="portfolio">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Languages />
      <Education />
      <Footer />
    </main>
  );
}

export default App;
