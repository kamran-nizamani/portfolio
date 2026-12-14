import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Glyph from './Glyph';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/research', label: 'Research' },
  { to: '/open-source', label: 'Open Source' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
];

const additionalLinks = [
  { to: '/resume', label: 'Resume' },
  { to: '/skills', label: 'Skills' },
  { to: '/learning', label: 'Learning' },
  { to: '/apply', label: 'Apply / Hire' },
];

export default function Navbar({ motionControlRef }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const toggleRef = useRef(null),
    headerRef = useRef(null);
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search, location.hash]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpen(false);
    };
    const media = window.matchMedia('(min-width: 1101px)');
    const onResize = (event) => {
      if (event.matches) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    media.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
      media.removeEventListener('change', onResize);
    };
  }, [open]);
  return (
    <header
      className={'site-header' + (open ? ' menu-open' : '')}
      ref={headerRef}
    >
      <div className="shell nav-shell">
        <Link
          className="brand"
          to="/"
          aria-label="Kamran Khan, home"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark" aria-hidden="true">
            k<span>.</span>
          </span>
          <span>
            kamran<span className="brand-domain">.dev</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <div className="nav-motion-slot" ref={motionControlRef} />
          <NavLink
            className="button button-small button-secondary nav-resume"
            to="/resume"
          >
            <Glyph name="book" size={16} /> Resume
          </NavLink>
          <button
            className="icon-button menu-toggle"
            type="button"
            ref={toggleRef}
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            <Glyph name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
      <nav
          id="mobile-navigation"
          className="mobile-nav shell"
          hidden={!open}
          aria-label="Mobile navigation"
        >
          {[...links, ...additionalLinks].map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href="https://github.com/kamran-nizamani"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            GitHub <Glyph name="github" size={18} />
          </a>
        </nav>
    </header>
  );
}
