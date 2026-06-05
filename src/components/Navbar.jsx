import { useState, useEffect } from 'react';
import logo from '../assets/logo.png';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#hero" className="nav-logo" style={{ display: 'flex', alignItems: 'center' }}>
          <img src={logo} alt="Apaar Shakti Kocher Logo" style={{ height: '36px', width: 'auto', objectFit: 'contain' }} />
        </a>

        <ul className="nav-links">
          {navLinks.map(link => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="nav-cta">
          Let's Talk →
        </a>

        <div
          className="nav-hamburger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
          id="nav-hamburger"
        >
          <span style={{ transform: mobileOpen ? 'rotate(45deg) translate(4px, 4.5px)' : 'none' }} />
          <span style={{ opacity: mobileOpen ? 0 : 1 }} />
          <span style={{ transform: mobileOpen ? 'rotate(-45deg) translate(4px, -4.5px)' : 'none' }} />
        </div>
      </div>

      {mobileOpen && (
        <div style={{
          background: 'rgba(10,10,10,0.97)',
          backdropFilter: 'blur(16px)',
          padding: '2rem',
          borderTop: '1px solid rgba(245,166,35,0.1)',
        }}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {navLinks.map(link => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem',
                    color: 'var(--white-dim)',
                    textDecoration: 'none',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  color: 'var(--amber)',
                  textDecoration: 'none',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                }}
              >
                Let's Talk →
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
