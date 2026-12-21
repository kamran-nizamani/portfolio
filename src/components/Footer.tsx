import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '../lib/contact';
import Glyph from './Glyph';

const year = new Date().getFullYear();

export default function Footer({ onInstall }: { onInstall?: () => void }) {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-grid">
          <Link className="brand" to="/" aria-label="Kamran Khan, home">
            <span className="brand-mark" aria-hidden="true">
              k<span>.</span>
            </span>
            <span>
              kamran<span className="brand-domain">.dev</span>
            </span>
          </Link>
          <p>Sukkur, Pakistan · Open to remote work</p>
          {onInstall && (
            <button type="button" className="install-again" onClick={onInstall}>
              <Glyph name="download" size={17} /> Install app
            </button>
          )}
          <div className="footer-links">
            <a href="https://www.linkedin.com/in/kamran-khan22" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a
              href="https://github.com/kamran-nizamani"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Glyph name="github" size={17} /> GitHub
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`}>
              <Glyph name="mail" size={17} /> Email
            </a>
          </div>
        </div>
        <nav className="footer-page-links" aria-label="Footer navigation">
          <div>
            <h2>Portfolio</h2>
            <Link to="/">Home</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/research">Research</Link>
            <Link to="/open-source">Open source</Link>
          </div>
          <div>
            <h2>Background</h2>
            <Link to="/about">About</Link>
            <Link to="/experience">Experience</Link>
            <Link to="/skills">Skills</Link>
            <Link to="/learning">Coursework</Link>
          </div>
          <div>
            <h2>Connect</h2>
            <Link to="/contact">Contact</Link>
            <Link to="/apply">Work with me</Link>
            <Link to="/resume">Résumé</Link>
          </div>
        </nav>
      </div>
      <div className="shell footer-bottom">
        <span>© {year} Kamran Khan</span>
        <span>Full-stack development · AI engineering · Open source</span>
        <a href="#page-top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
