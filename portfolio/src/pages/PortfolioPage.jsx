import { useEffect, useState } from 'react';
import AxonPortfolio from '../three/AxonPortfolio';
import ContactForm from '../components/ContactForm';
import { achievements, certifications, education, experience, profile, projects, skillCategories } from '../data/portfolio';

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export default function PortfolioPage() {
  const [section, setSection] = useState('home');
  const [projectIndex, setProjectIndex] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const project = projects[projectIndex];

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(query.matches);
    query.addEventListener?.('change', updatePreference);
    return () => query.removeEventListener?.('change', updatePreference);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setContactOpen(false);
      if (contactOpen || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        if (section === 'work') setProjectIndex((index) => (index + 1) % projects.length);
        else setSection((current) => sections[(sections.findIndex((item) => item.id === current) + 1) % sections.length].id);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        if (section === 'work') setProjectIndex((index) => (index - 1 + projects.length) % projects.length);
        else setSection((current) => sections[(sections.findIndex((item) => item.id === current) - 1 + sections.length) % sections.length].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [section, contactOpen]);

  return (
    <main id="main-content" className="axon-shell">
      <a className="skip-link" href="#axon-navigation">Skip to portfolio controls</a>
      <div className="axon-atmosphere" aria-hidden="true" />
      <AxonPortfolio section={section} projectIndex={projectIndex} onSelect={setSection} reducedMotion={reducedMotion} />

      <div className="axon-interface">
        <header className="axon-header">
          <button className="axon-brand" type="button" onClick={() => setSection('home')} aria-label="AXON ONE home">
            <span className="brand-glyph" aria-hidden="true"><i /><i /><i /><i /></span>
            <span><strong>AXON ONE</strong><small>PRIYANSHU JOSHI / PORTFOLIO</small></span>
          </button>
          <div className="header-state"><span className="live-dot" /> INTERACTIVE PROFILE <span className="header-year">2026 / 27</span></div>
          <a className="resume-link" href={profile.resume} download>RESUME <span aria-hidden="true">↗</span></a>
        </header>

        <div className="scene-readout" aria-live="polite">
          <span className="readout-index">{String(sections.findIndex((item) => item.id === section)).padStart(2, '0')}</span>
          <span className="readout-rule" />
          <span>{sections.find((item) => item.id === section)?.label}</span>
          {section === 'work' && <span className="readout-project">PROJECT {String(projectIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>}
        </div>

        {section === 'work' && (
          <div className="project-switcher" aria-label="Project navigation">
            <button type="button" onClick={() => setProjectIndex((index) => (index - 1 + projects.length) % projects.length)} aria-label="Previous project">←</button>
            <span>{String(projectIndex + 1).padStart(2, '0')} <i>/</i> {String(projects.length).padStart(2, '0')}</span>
            <button type="button" onClick={() => setProjectIndex((index) => (index + 1) % projects.length)} aria-label="Next project">→</button>
          </div>
        )}

        <nav id="axon-navigation" className="axon-navigation" aria-label="3D portfolio sections">
          {sections.map((item, index) => (
            <button key={item.id} type="button" aria-pressed={section === item.id} onClick={() => setSection(item.id)}>
              <span className="nav-number">0{index}</span>{item.label}
            </button>
          ))}
        </nav>

        <footer className="axon-footer">
          <span>MOVE THROUGH THE NODES TO EXPLORE</span>
          {section === 'work' ? (
            <div className="project-links">
              {project.github.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}
            </div>
          ) : section === 'contact' ? (
            <div className="contact-shortcuts">
              <a href={`mailto:${profile.email}`}>EMAIL <span aria-hidden="true">↗</span></a>
              <a href={profile.github} target="_blank" rel="noreferrer">GITHUB <span aria-hidden="true">↗</span></a>
              <button type="button" onClick={() => setContactOpen(true)}>SEND A MESSAGE <span aria-hidden="true">↗</span></button>
            </div>
          ) : (
            <button className="footer-contact" type="button" onClick={() => { setSection('contact'); setContactOpen(true); }}>START A CONVERSATION <span aria-hidden="true">↗</span></button>
          )}
        </footer>
      </div>

      {contactOpen && (
        <div className="contact-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setContactOpen(false); }}>
          <section className="contact-dialog" role="dialog" aria-modal="true" aria-labelledby="contact-dialog-title">
            <div className="dialog-header">
              <div><span>AXON ONE / TRANSMISSION</span><h2 id="contact-dialog-title">Send a message.</h2></div>
              <button type="button" onClick={() => setContactOpen(false)} aria-label="Close contact form">×</button>
            </div>
            <ContactForm />
          </section>
        </div>
      )}

      <PortfolioTextAlternative />
    </main>
  );
}

function PortfolioTextAlternative() {
  return (
    <div className="sr-only">
      <h1>{profile.name} — AXON ONE interactive 3D portfolio</h1>
      <p>{profile.role}. {profile.summary}</p>
      <p>{profile.intro} Based in {profile.location}. Current focus: {profile.focus}.</p>
      <section aria-label="Selected projects">
        <h2>Projects</h2>
        {projects.map((item) => (
          <article key={item.id}>
            <h3>{item.title}</h3><p>{item.kind}. {item.description}</p>
            <p>Stack: {item.stack.join(', ')}</p><ul>{item.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            {item.github.map((link) => <a key={link.url} href={link.url}>{link.label}</a>)}
          </article>
        ))}
      </section>
      <section aria-label="Technology toolkit">
        <h2>Toolkit</h2>
        {Object.entries(skillCategories).map(([category, items]) => <p key={category}><strong>{category}:</strong> {items.join(', ')}</p>)}
      </section>
      <section aria-label="Experience and education">
        <h2>Journey</h2>
        {experience.map((item) => <article key={item.role}><h3>{item.role} — {item.subtitle}</h3><ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul></article>)}
        {education.map((item) => <article key={item.degree}><h3>{item.degree}</h3><p>{item.institution}, {item.location}. {item.details}. {item.coursework}</p></article>)}
        <h3>Highlights</h3>{achievements.map((item) => <p key={item.title}>{item.title}: {item.detail}</p>)}
        <h3>Certifications</h3>{certifications.map((item) => <p key={item.name}>{item.name} — {item.issuer} {item.year}</p>)}
      </section>
      <section aria-label="Contact details"><h2>Contact</h2><p>{profile.email} · {profile.phone}</p><a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a><a href={profile.resume} download>Download résumé</a></section>
    </div>
  );
}
