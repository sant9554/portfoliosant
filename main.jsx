import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2,
  BrainCircuit, Database, Globe, Terminal, ExternalLink, Download,
  GraduationCap, Sparkles, BriefcaseBusiness, MapPin, Send
} from 'lucide-react';
import { profile, skills, projects, education, socials } from './siteData';
import './style.css';

const IconFor = ({ name, size=18 }) => {
  const props = { size, strokeWidth: 1.8 };
  const map = { code: <Code2 {...props}/>, brain: <BrainCircuit {...props}/>, database: <Database {...props}/>, globe: <Globe {...props}/>, terminal: <Terminal {...props}/> };
  return map[name] || <Code2 {...props}/>;
};

function App() {
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [['About','about'],['Skills','skills'],['Projects','projects'],['Education','education'],['Contact','contact']];

  const updateContact = (event) => {
    const { name, value } = event.target;
    setContactForm(current => ({ ...current, [name]: value }));
  };
  const submitContact = (event) => {
    event.preventDefault();
    const body = `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\n${contactForm.message}`;
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(contactForm.subject || 'Portfolio enquiry')}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return <div className="app-shell">
    <div className="ambient ambient-one"></div><div className="ambient ambient-two"></div>
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">S<span>K</span></span><span>SANT<span className="brand-dot">.</span></span></a>
      <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {nav.map(([label,id]) => <a key={id} href={'#'+id} onClick={closeMenu}>{label}</a>)}
        <a href="/resume.docx" download="Sant-Kumar-Rajput-Resume.docx" onClick={closeMenu}>Resume ↓</a>
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"></span> OPEN TO INTERNSHIP OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I'M</p>
          <h1>Sant Kumar<br/><span>Rajput<span className="accent">.</span></span></h1>
          <div className="role-line"><span className="role-rule"></span> Computer Science Student <span className="role-sep">/</span> Developer</div>
          <p className="hero-description">I enjoy turning ideas into useful digital experiences. I build with modern web technologies and explore how AI can solve real-world problems.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href="#contact">Get in touch <Mail size={16}/></a>
            <a className="button button-resume" href="/resume.docx" download="Sant-Kumar-Rajput-Resume.docx"><Download size={16}/> Download resume</a>
          </div>
          <div className="hero-socials">
            <a href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
            <a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18}/></a>
            <span className="social-caption">LET'S CONNECT</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="photo-orbit orbit-a"></div><div className="photo-orbit orbit-b"></div>
          <div className="photo-frame"><img src="/images/profile.jpeg" alt="Portrait of Sant Kumar Rajput"/></div>
          <div className="photo-label"><span className="label-line"></span><span>BUILD • LEARN • CREATE</span></div>
          <div className="floating-card card-top"><span className="float-icon"><Code2 size={17}/></span><span><b>Developer</b><small>Always building</small></span></div>
          <div className="floating-card card-bottom"><span className="float-icon violet"><BrainCircuit size={18}/></span><span><b>AI & Innovation</b><small>Curious by nature</small></span></div>
          <div className="hero-index">01 <span>/ 05</span></div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="section-wrap section-block" id="about">
        <div className="section-heading"><span className="section-index">01 / ABOUT</span><h2>More than just<br/><span>writing code.</span></h2></div>
        <div className="about-grid">
          <div className="about-lead"><p className="large-copy">I'm a <span className="text-accent">B.Tech Computer Science</span> student with a strong interest in software development, problem-solving, and AI-powered applications.</p><p>I like learning by building. From full-stack web applications to intelligent tools, my focus is on understanding the fundamentals and creating projects that are practical, clear, and useful.</p><p>I'm currently strengthening my development and DSA skills while preparing for software engineering opportunities.</p></div>
          <div className="about-side">
            <div className="info-tile"><span className="tile-icon"><GraduationCap/></span><div><small>EDUCATION</small><b>B.Tech · Computer Science</b><span>JSS Academy of Technical Education, Noida</span></div></div>
            <div className="info-tile"><span className="tile-icon"><MapPin/></span><div><small>BASED IN</small><b>Uttar Pradesh, India</b><span>Open to learning and opportunities</span></div></div>
            <div className="info-tile"><span className="tile-icon"><Sparkles/></span><div><small>INTERESTS</small><b>Web Development · AI/ML</b><span>Building, experimenting, improving</span></div></div>
          </div>
        </div>
      </section>

      <section className="section-wrap section-block" id="skills">
        <div className="section-heading"><span className="section-index">02 / TOOLKIT</span><h2>Technologies I<br/><span>work with.</span></h2><p className="heading-note">A growing toolkit for building reliable software and thoughtful user experiences.</p></div>
        <div className="skills-grid">
          {skills.map((group,i)=><article className="skill-card" key={group.title}><div className="skill-card-top"><span className="skill-icon"><IconFor name={group.icon} size={21}/></span><span className="skill-number">0{i+1}</span></div><h3>{group.title}</h3><p>{group.description}</p><div className="skill-tags">{group.items.map(item=><span key={item}>{item}</span>)}</div></article>)}
        </div>
      </section>

      <section className="section-wrap section-block" id="projects">
        <div className="section-heading project-heading"><div><span className="section-index">03 / SELECTED WORK</span><h2>Things I've<br/><span>been building.</span></h2></div><p className="heading-note">A selection of development work and project explorations. Add your live demos and repository links to make each project clickable.</p></div>
        <div className="projects-grid">
          {projects.map((project,i)=><article className="project-card" key={project.name}>
            <div className={`project-art art-${i+1}`}><div className="art-grid"></div><span className="art-symbol">{project.symbol}</span><span className="art-count">PROJECT / 0{i+1}</span><span className="art-type">{project.type}</span></div>
            <div className="project-content"><div className="project-title-row"><h3>{project.name}</h3><span className="project-arrow"><ArrowUpRight size={18}/></span></div><p>{project.description}</p><div className="project-stack">{project.stack.map(t=><span key={t}>{t}</span>)}</div></div>
          </article>)}
        </div>
        <p className="project-note"><span className="note-dot"></span> Project links and exact descriptions can be added once you share your GitHub repositories or live URLs.</p>
      </section>

      <section className="section-wrap section-block" id="education">
        <div className="section-heading"><span className="section-index">04 / JOURNEY</span><h2>Learning with<br/><span>purpose.</span></h2></div>
        <div className="timeline">
          {education.map((item,i)=><div className="timeline-item" key={item.title}><div className="timeline-marker">{i+1}</div><div className="timeline-body"><div className="timeline-meta">{item.period}<span>{item.status}</span></div><h3>{item.title}</h3><p>{item.place}</p>{item.detail && <small>{item.detail}</small>}</div></div>)}
        </div>
      </section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner">
        <span className="section-index">05 / CONTACT</span><div className="contact-layout"><div><h2>Have an idea?<br/><span>Let's build it.</span></h2><p>I'm interested in internships, collaboration, and opportunities to learn by contributing to meaningful projects.</p><div className="contact-links contact-socials"><a href={socials.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href={socials.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a></div></div><form className="contact-card contact-form" onSubmit={submitContact}>
          <span className="contact-card-label">SEND ME A MESSAGE</span>
          <div className="form-row"><label>Your name<input name="name" value={contactForm.name} onChange={updateContact} placeholder="Enter your name" required /></label><label>Your email<input name="email" type="email" value={contactForm.email} onChange={updateContact} placeholder="you@example.com" required /></label></div>
          <label>Subject<input name="subject" value={contactForm.subject} onChange={updateContact} placeholder="What would you like to discuss?" required /></label>
          <label>Message<textarea name="message" value={contactForm.message} onChange={updateContact} placeholder="Write your message..." rows="5" required /></label>
          <button className="button button-primary form-submit" type="submit">Send message <Send size={16}/></button>
          <p className="form-hint">Your email app will open with your message ready to send.</p>
        </form></div>
      </div></section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">S<span>K</span></span><span>SANT<span className="brand-dot">.</span></span></a><span>Designed & built by Sant Kumar Rajput</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);
