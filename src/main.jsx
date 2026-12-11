import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  Mail,
  MapPin,
  ArrowUpRight,
  Download,
  Code2,
  Database,
  MonitorSmartphone,
  ExternalLink,
  BriefcaseBusiness,
  GraduationCap
} from "lucide-react";

import { FaGithub , FaLinkedin } from "react-icons/fa";
import './style.css';

const projects = [
  {
    number: '01', title: 'HunarHub', type: 'Full Stack Marketplace',
    description: 'A digital marketplace where local micro-entrepreneurs can showcase their businesses and products, while customers discover local talent and place service requests or orders.',
    stack: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    live: 'https://hunar-hub-dusky.vercel.app/',
    Github : 'https://Github.com/revathica/HunarHub'
  },
  {
    number: '02', title: 'Emergency Home Service', type: 'Full Stack · Auto Dispatch',
    description: 'A home-service booking application for plumbing, electrical work, AC repair, appliance repair, carpentry and painting, with online-worker selection and booking status updates.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Geolocation'],
    live: 'https://emergency-home-services.vercel.app/',
    Github : 'https://Github.com/revathica/emergency-home-services'
  },
  {
    number: '03', title: 'Hospital Website', type: 'Web Application',
    description: 'A healthcare appointment platform for viewing doctor availability and booking appointments online, with automated scheduling support.',
    stack: ['Python', 'Django', 'HTML', 'CSS', 'MySQL'],
    Github : 'https://Github.com/revathica/Nova-hospital/'
  }
];

const skillGroups = [
  { icon: MonitorSmartphone, title: 'Frontend', items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design'] },
  { icon: Code2, title: 'Backend & APIs', items: ['Node.js', 'Express.js', 'REST APIs', 'CRUD Operations'] },
  { icon: Database, title: 'Database & Tools', items: ['MongoDB', 'Mongoose', 'MySQL', 'Git', 'Github ', 'JSON'] }
];

function App() {
  return <div className="app">
    <header className="topbar">
      <a className="brand" href="#home">R<span>.</span></a>
      <nav>
        <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#journey">Journey</a><a href="#contact" className="nav-cta">Contact <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"></span> OPEN TO ENTRY-LEVEL OPPORTUNITIES</div>
          <p className="hello">Hello, I'm</p>
          <h1>Revathi <span>C.A</span></h1>
          <h2>Junior Full Stack Developer <i>·</i> Frontend Developer</h2>
          <p className="intro">I build responsive web experiences and practical applications using React, JavaScript, Node.js and MongoDB. I enjoy turning ideas into useful, user-friendly products.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button secondary" href="/resume.pdf" target="_blank" rel="noreferrer"><Download size={17}/> View resume</a>
          </div>
          <div className="socials">
            <a href="https://Github.com/revathica" target="_blank" rel="noreferrer" aria-label="Github"><FaGithub /></a>
            <a href="https://linkedin.com/in/revathi-c-a-499b09207/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin/></a>
            <a href="mailto:revathica6@gmail.com" aria-label="Email"><Mail/></a>
            <span className="location"><MapPin size={15}/> Kerala, India</span>
          </div>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="profile-card">
            <div className="profile-initials">R<span>.</span></div>
            <div className="profile-caption"><span>DEVELOPER</span><strong>Curious mind.<br/>Practical solutions.</strong></div>
          </div>
          <div className="float-tag tag-react">React.js</div><div className="float-tag tag-node">Node.js</div><div className="float-tag tag-db">MongoDB</div>
          <div className="spark spark-one">✳</div><div className="spark spark-two">✦</div>
        </div>
        <a href="#about" className="scroll-hint">SCROLL TO EXPLORE <span>↓</span></a>
      </section>

      <section className="section about" id="about">
        <div className="section-label">01 / ABOUT ME</div>
        <div className="section-heading"><h2>Building with purpose,<br/><span>learning every day.</span></h2></div>
        <div className="about-grid">
          <p className="about-lead">I’m a BCA graduate with a Diploma in Computer Engineering and hands-on experience developing full-stack web applications.</p>
          <div className="about-detail"><p>My project work has given me practical exposure to frontend development, backend APIs, database integration and responsive interfaces. Before focusing on software development, I also gained professional experience in airport back-office and purchase operations.</p><p>I’m now looking for an opportunity to contribute, grow as a developer and keep building meaningful digital products.</p><div className="mini-facts"><span><b>BCA</b> Graduate</span><span><b>3</b> Projects</span><span><b>Full Stack</b> Focus</span></div></div>
        </div>
      </section>

      <section className="section skills" id="skills">
        <div className="section-label">02 / TOOLKIT</div>
        <div className="section-heading"><h2>Technologies I <span>work with.</span></h2><p>A growing toolkit for creating complete web experiences.</p></div>
        <div className="skill-grid">{skillGroups.map(group => <article className="skill-card" key={group.title}><div className="skill-icon"><group.icon size={22}/></div><h3>{group.title}</h3><div className="pills">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
        <div className="other-skills">Also familiar with <b>Python</b>, <b>Django</b>, <b>browser geolocation</b> and <b>OOP</b>.</div>
      </section>

      <section className="section projects" id="projects">
        <div className="section-label">03 / SELECTED WORK</div>
        <div className="section-heading projects-heading"><h2>Projects that bring<br/><span>ideas to life.</span></h2><p>Hands-on applications built during my learning and development journey.</p></div>
        <div className="project-list">{projects.map(p => <article className="project-card" key={p.number}>
          <div className="project-number">{p.number}</div><div className="project-content"><div className="project-type">{p.type}</div><h3>{p.title}</h3><p>{p.description}</p><div className="pills">{p.stack.map(s => <span key={s}>{s}</span>)}</div><div className="project-links">{p.live && <a href={p.live} target="_blank" rel="noreferrer">Live demo <ExternalLink size={15}/></a>}<a href={p.Github } target="_blank" rel="noreferrer">Github  <FaGithub  size={15}/></a></div></div>
          <div className="project-mark"><ArrowUpRight size={30}/></div>
        </article>)}</div>
      </section>

      <section className="section journey" id="journey">
        <div className="section-label">04 / MY JOURNEY</div>
        <div className="section-heading"><h2>Experience & <span>education.</span></h2></div>
        <div className="timeline">
          <article><div className="timeline-icon"><BriefcaseBusiness size={19}/></div><div><span className="timeline-date">2026 – JAN 2027 · IN PROGRESS</span><h3>Full Stack Development Intern</h3><h4>Unified Mentor</h4><p>Developing practical web application projects and applying frontend, backend, database and API concepts using React, JavaScript, Node.js, Express.js and MongoDB.</p></div></article>
          <article><div className="timeline-icon"><BriefcaseBusiness size={19}/></div><div><span className="timeline-date">2014 – 2024</span><h3>Back Office / Purchase Department</h3><h4>Duty Free – Airport</h4><p>Maintained purchase records and documentation, coordinated with internal teams and supported daily operational activities.</p></div></article>
          <article><div className="timeline-icon"><GraduationCap size={19}/></div><div><span className="timeline-date">2021</span><h3>Bachelor of Computer Applications (BCA)</h3><h4>IGNOU · CGPA 7.0/10</h4></div></article>
          <article><div className="timeline-icon"><GraduationCap size={19}/></div><div><span className="timeline-date">2014</span><h3>Diploma in Computer Engineering</h3><h4>SSM Polytechnic College, Tirur · CGPA 7.44/10</h4></div></article>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="section-label">05 / LET'S CONNECT</div>
        <h2>Have an opportunity<br/>or a project in mind?</h2>
        <p>I’d love to hear from you. Let’s connect and explore how I can contribute to your team.</p>
        <a className="button primary contact-button" href="mailto:revathica6@gmail.com">Get in touch <ArrowUpRight size={17}/></a>
        <div className="contact-links"><a href="mailto:revathica6@gmail.com"><Mail size={17}/> revathica6@gmail.com</a><a href="https://linkedin.com/in/revathi-c-a-499b09207/" target="_blank" rel="noreferrer"><FaLinkedin size={17}/> LinkedIn</a><a href="https://Github.com/revathica" target="_blank" rel="noreferrer"><FaGithub  size={17}/> Github </a></div>
      </section>
    </main>
    <footer><a className="brand" href="#home">R<span>.</span></a><span>Designed & built by Revathi C.A · © 2026</span><a href="#home">Back to top ↑</a></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
