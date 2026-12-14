import portfolio from "./data/fa.json";
import common from "./data/common.json";
import profileImage from "./assets/profile.jpg";
import "./App.css";
import "./PersianApp.css";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import { SiDuolingo } from "react-icons/si";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="nav-name">{portfolio.personal.name}</span>
        <span className="nav-title">{portfolio.personal.title}</span>
      </div>

      <div className="nav-links">
        <a href="#home">خانه</a>
        <a href="#about">درباره من</a>
        <a href="#skills">مهارت‌ها</a>
        <a href="#projects">پروژه‌ها</a>
        <a href="/portfolio/" className="language-toggle">
          EN
          <span className="flag uk-flag">
            <svg viewBox="0 0 60 30" aria-hidden="true">
              <clipPath id="uk-clip">
                <rect width="60" height="30" />
              </clipPath>

              <g clipPath="url(#uk-clip)">
                <path fill="#012169" d="M0 0h60v30H0z" />
                <path stroke="#fff" strokeWidth="6" d="M0 0l60 30M60 0L0 30" />
                <path stroke="#C8102E" strokeWidth="2.5" d="M0 0l60 30M60 0L0 30" />
                <path stroke="#fff" strokeWidth="10" d="M30 0v30M0 15h60" />
                <path stroke="#C8102E" strokeWidth="6" d="M30 0v30M0 15h60" />
              </g>
            </svg>
          </span>
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-subtitle">درود!</p>

        <h1>{portfolio.personal.name}</h1>

        <p className="hero-description">
          {portfolio.personal.description}
        </p>

        <div className="social-links">
          <a href={common.socials.github} target="_blank" rel="noreferrer" title="گیتهاب">
            <FaGithub />
          </a>

          <a href={common.socials.linkedin} target="_blank" rel="noreferrer" title="لینکداین">
            <FaLinkedin />
          </a>

          <a href={common.socials.duolingo} target="_blank" rel="noreferrer" title="دولینگو">
            <SiDuolingo />
          </a>

          <a href={`mailto:${common.socials.email}`}>
            <FaEnvelope />
          </a>
        </div>
      </div>

      <img
        src={profileImage}
        alt="تصویر پروفایل"
        className="profile-image"
      />
    </section>
  );
}

function About() {
  return (
    <section id="about">
      <h2 className="section-title">درباره من</h2>
      <p>{portfolio.about.description}</p>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills">
      <h2 className="section-title">مهارت‌ها</h2>

      <div className="skills-container">
        {common.skills.map((skill) => (
          <span className="skill" key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects">
      <h2 className="section-title">پروژه‌ها</h2>

      <div className="projects-container">
        {portfolio.projects.slice(0, 3).map((project) => (
          <div className="project-card" key={project.name}>
            <h3>{project.name}</h3>

            <p>{project.description}</p>

            <div className="technologies">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a href={project.github} target="_blank" rel="noreferrer">
              مشاهده در گیت‌هاب ←
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

function Languages() {
  return (
    <section id="languages">
      <h2 className="section-title">زبان‌ها</h2>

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
      <h2 className="section-title">تحصیلات</h2>

      <div className="education-container">
        {portfolio.education.map((education, index) => (
          <div className="education-card" key={index}>
            <div className="education-date">
              {education.startDate} — {education.endDate}
            </div>

            <div className="education-content">
              <h3>{education.institution}</h3>
              <h4>{education.degree}</h4>
              <p>رشته: {education.field}</p>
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
      <p>
        © {new Date().getFullYear()} P4ranoidMarvin
      </p>

      <div className="footer-links">
        <a href={common.socials.github} target="_blank" rel="noreferrer" title="گیت‌هاب">
          <FaGithub />
        </a>

        <a href={common.socials.linkedin} target="_blank" rel="noreferrer" title="لینکدین">
          <FaLinkedin />
        </a>

        <a href={common.socials.duolingo} target="_blank" rel="noreferrer" title="دولینگو">
            <SiDuolingo />
          </a>

        <a href={`mailto:${common.socials.email}`} title="ایمیل">
          <FaEnvelope />
        </a>
      </div>
    </footer>
  );
}

export default function PersianApp() {
  return (
    <main className="portfolio" dir="rtl">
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
