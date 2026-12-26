import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, MotionConfig } from 'framer-motion';
import {
  ArrowRight, ArrowUp, Briefcase, Code2, Download, ExternalLink,
  FolderOpen, Github, GraduationCap, Linkedin, Mail, Menu, Rocket,
  X, Phone, MapPin, Send
} from 'lucide-react';
import { me, projects } from './data';
import './index.css';

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact'];

const tech = [
  ['Python', 'python'], ['C', 'c'], ['C++', 'cplusplus'],
  ['SQL', 'mysql'], ['NumPy', 'numpy'], ['Pandas', 'pandas'],
  ['Scikit-learn', 'scikitlearn'], ['TensorFlow', 'tensorflow'],
  ['PyTorch', 'pytorch'], ['OpenCV', 'opencv'], ['Flask', 'flask'],
  ['FastAPI', 'fastapi'], ['React', 'react'], ['Docker', 'docker'],
  ['Keras', 'keras'], ['Streamlit', 'streamlit'],
  ['GitHub', 'github']
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="navbar">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span className="brand-mark">&lt;/&gt;</span>
          <span>K. Avinash</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div className={`nav-menu ${open ? 'open' : ''}`}>
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  className={active === item.toLowerCase() ? 'active' : ''}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>
            <Send size={16} /> Get in Touch
          </a>
        </div>
      </nav>
    </header>
  );
}

function SectionTitle({ icon: Icon, title, aside }) {
  return (
    <div className="section-title">
      <h2>{Icon && <Icon size={21} />}{title}</h2>
      {aside && <a href={aside.href}>{aside.label}<ArrowRight size={14} /></a>}
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
        <p className="greeting">Hello, I'm</p>
        <h1>K. <span>Avinash</span></h1>
        <p className="role">AI / ML Engineer (Aspiring)</p>
        <p className="intro">
          CSE (AI) student, AI developer and problem solver passionate about
          building real-world AI solutions, data-driven products and impactful technology.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#projects"><Rocket size={18} />View My Projects<ArrowRight size={16} /></a>
          <a className="button secondary" href={me.github} target="_blank" rel="noreferrer"><Github size={18} />GitHub Profile</a>
        </div>
        <div className="socials" aria-label="Social links">
          {me.linkedin && <a href={me.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>}
          <a href={me.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
          <a href="mailto:avi79155@gmail.com" aria-label="Email"><Mail /></a>
        </div>
      </motion.div>

      <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
        <div className="portrait-orbit">
          <div className="portrait">
            <img src="/images/profile.png" alt="K. Avinash" />
          </div>
        </div>
        <motion.div className="code-card" animate={{ y: [0, -7, 0] }} transition={{ duration: 4, repeat: Infinity }}>
          <div className="code-dots"><i /><i /><i /></div>
          <pre><code><b>1</b>  <em>&gt; build()</em>{'\n'}<b>2</b>  {'  AI Models'}{'\n'}<b>3</b>  {'  Web Apps'}{'\n'}<b>4</b>  {'  ML Pipelines'}{'\n'}<b>5</b>  {'  Deploy()'}{'\n'}<b>6</b>  {'  Innovate()'}</code></pre>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Stats() {
  const stats = [
    [GraduationCap, 'Final Year Student', 'B.Sc. CSE (AI)'],
    [Code2, 'Projects Built', '3 featured projects'],
    [Github, 'GitHub Contributions', 'View my activity'],
    [Rocket, 'Career Target', 'AI / ML Engineer']
  ];
  return (
    <div className="stats-grid">
      {stats.map(([Icon, label, detail]) => (
        <div className="stat" key={label}>
          <Icon className="stat-icon" />
          <div><strong>{label}</strong><span>{detail}</span></div>
        </div>
      ))}
    </div>
  );
}

function TechStack() {
  return (
    <div className="tech-strip" id="skills">
      <div className="tech-heading"><LayersIcon /><strong>Tech Stack &amp; Skills</strong></div>
      <div className="tech-list">
        {tech.map(([name, icon]) => (
          <div className="tech-item" key={name}>
            <img src={`https://cdn.simpleicons.org/${icon}`} alt="" loading="lazy" />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LayersIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5M3 17l9 5 9-5" /></svg>;
}

function ProjectsSection() {
  return (
    <section id="projects" className="projects-section">
      <SectionTitle icon={FolderOpen} title="Featured Projects" aside={{ label: 'View All', href: me.github }} />
      <div className="project-list">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-icon"><Code2 /></div>
            <div className="project-info">
              <div className="project-top">
                <h3>{project.title}</h3>
                {project.repo && (
                  <a href={`${me.github}/${project.repo}`} target="_blank" rel="noreferrer" aria-label={`View ${project.title} code`}>
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
              <p>{project.text}</p>
              <div className="tags">{project.tech.map((tag) => <span key={tag}>{tag}</span>)}</div>
              {project.demo && <a className="project-live" href={project.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={13} /></a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function AboutGoals() {
  return (
    <section id="about" className="about-section">
      <div className="info-grid">
        <article className="info-card about-card" id="experience">
          <SectionTitle icon={Briefcase} title="About Me" />
          <p>
            I'm a Computer Science with AI student with a strong interest in Machine Learning,
            Deep Learning and Generative AI. I enjoy turning ideas into real products using Python
            and modern tools.
          </p>
          <p>
            My work spans practical software, machine learning and AI projects, from data pipelines
            to intelligent web applications.
          </p>
          <div className="about-actions">
            <a className="button primary" href="/resume.pdf" download="Avinash-K-Resume.pdf"><Download size={17} />Download Resume</a>
            <a className="button secondary" href="#education">More About Me <ArrowRight size={15} /></a>
          </div>
        </article>
      </div>
    </section>
  );
}

function EducationAndContact() {
  return (
    <>
      <section id="education" className="education-section">
        <SectionTitle icon={GraduationCap} title="Education" />
        <article className="education-card">
          <div className="education-icon"><GraduationCap /></div>
          <div>
            <h3>B.Sc. Computer Science with Artificial Intelligence</h3>
            <p className="institution">Lakshmi Bangaru Arts and Science College</p>
            <p>University of Madras · Expected 2027 · CGPA 7.38</p>
          </div>
        </article>
      </section>

      <section id="contact" className="contact-section">
        <div>
          <SectionTitle icon={Mail} title="Get In Touch" />
          <h3>Have an idea? Let's build something intelligent.</h3>
          <p>I am open to internships, entry-level opportunities and practical collaborations.</p>
          <div className="contact-links">
            <a href="mailto:avi79155@gmail.com"><Mail /> avi79155@gmail.com</a>
            <a href="tel:+917094857447"><Phone /> +91 70948 57447</a>
            <span><MapPin /> Chennai, India</span>
          </div>
          <div className="socials">
            <a href={me.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
            {me.linkedin && <a href={me.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>}
          </div>
        </div>
        <form className="contact-form" action={`mailto:${me.email}`} method="post" encType="text/plain">
          <label>Name<input name="name" required placeholder="Your name" /></label>
          <label>Email<input name="email" type="email" required placeholder="you@example.com" /></label>
          <label>Message<textarea name="message" required rows="5" placeholder="Tell me about your project..." /></label>
          <button className="button primary" type="submit"><Send size={17} />Send Message</button>
        </form>
      </section>
    </>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <TechStack />
        <ProjectsSection />
        <AboutGoals />
        <EducationAndContact />
      </main>
      <footer>© {new Date().getFullYear()} K. Avinash · Chennai, India</footer>
      <a className="back-top" href="#home" aria-label="Back to top"><ArrowUp size={18} /></a>
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')).render(<App />);
