import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio';

const links = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Selected work', id: 'work' },
  { label: 'Toolkit', id: 'stack' },
  { label: 'Journey', id: 'journey' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24);
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });

    const observer = new IntersectionObserver((entries) => {
      const active = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (active) setActiveSection(active.target.id);
    }, { rootMargin: '-24% 0px -62% 0px', threshold: [0, 0.2, 0.5, 0.8] });

    links.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener('scroll', updateScroll);
      observer.disconnect();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="nav-shell page-width">
        <a className="brand-lockup" href="#home" onClick={closeMenu} aria-label="Priyanshu Joshi, home">
          <svg className="brand-mark" viewBox="0 0 142.6 30" aria-hidden="true">
            <rect x="0" y="0" width="8.2" height="8.2" /><rect x="19.2" y="0" width="8.2" height="8.2" />
            <rect x="76.8" y="0" width="8.2" height="8.2" /><rect x="115.2" y="0" width="8.2" height="8.2" />
            <rect x="57.6" y="10.9" width="8.2" height="8.2" /><rect x="134.4" y="10.9" width="8.2" height="8.2" />
            <rect x="0" y="21.8" width="8.2" height="8.2" />
          </svg>
          <span className="brand-name">PRIYANSHU JOSHI<small>FULL-STACK / AI</small></span>
        </a>

        <div className="nav-context">
          <span>Software with intention.</span>
          <span>Products shaped by code and curiosity.</span>
        </div>

        <address className="header-contact">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <span>{profile.location} <i>·</i> EST. 2027</span>
        </address>

        <div className="nav-actions">
          <span className="nav-language">EN</span>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      <nav id="primary-navigation" className={`primary-navigation${menuOpen ? ' menu-open' : ''}`} aria-label="Primary navigation" aria-hidden={!menuOpen}>
        <p className="eyebrow"><span>INDEX</span> / PRIYANSHU JOSHI</p>
        {links.map((link, index) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={activeSection === link.id ? 'is-active' : ''}
            aria-current={activeSection === link.id ? 'location' : undefined}
            onClick={closeMenu}
          >
            <span className="nav-number">0{index + 1}</span><span>{link.label}</span><span className="nav-arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </nav>
    </header>
  );
}
