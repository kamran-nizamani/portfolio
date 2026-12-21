import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import SoundToggle from './SoundToggle';
import Glyph from './Glyph';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/research', label: 'Research' },
  { to: '/open-source', label: 'Open source' },
  { to: '/experience', label: 'Experience' },
  { to: '/skills', label: 'Skills' },
  { to: '/contact', label: 'Contact' },
];

const additionalLinks = [
  { to: '/resume', label: 'Résumé' },
  { to: '/learning', label: 'Learning' },
  { to: '/apply', label: 'Apply / Hire' },
];

export default function Navbar({ motionControlRef }: { motionControlRef: React.Ref<HTMLDivElement> }) {
  const location = useLocation();
  const [openedAt, setOpenedAt] = useState<typeof location | null>(null);
  const open = openedAt === location;
  const toggleRef = useRef<HTMLButtonElement>(null),
    headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenedAt(null);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpenedAt(null);
    };
    const media = window.matchMedia('(min-width: 1101px)');
    const onResize = (event: MediaQueryListEvent) => {
      if (event.matches) setOpenedAt(null);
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
          onClick={() => setOpenedAt(null)}
        >
          <img className="nav-portrait" src="/profile.png" width="44" height="44" alt="" />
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
          <SoundToggle path={location.pathname} />
          <div className="nav-motion-slot" ref={motionControlRef} />
          <NavLink
            className="button button-small button-secondary nav-resume"
            to="/resume"
          >
            <Glyph name="book" size={16} /> Résumé
          </NavLink>
          <button
            className="icon-button menu-toggle"
            type="button"
            ref={toggleRef}
            onClick={() => setOpenedAt(open ? null : location)}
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
              onClick={() => setOpenedAt(null)}
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href="https://github.com/kamran-nizamani"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpenedAt(null)}
          >
            GitHub <Glyph name="github" size={18} />
          </a>
        </nav>
    </header>
  );
}
