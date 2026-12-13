import { Link } from 'react-router-dom';
import Glyph from './Glyph';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <Link className="brand" to="/" aria-label="Kamran Khan, home">
          <span className="brand-mark" aria-hidden="true">
            k<span>.</span>
          </span>
          <span>
            kamran<span className="brand-domain">.dev</span>
          </span>
        </Link>
        <p>Useful software. Thoughtful engineering.</p>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/kamran-khan22" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a
            href="https://github.com/kamran-nizamani"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Glyph name="github" size={17} /> GitHub
          </a>
          <a href="mailto:kamrannizamani35@gmail.com">
            <Glyph name="mail" size={17} /> Email
          </a>
        </div>
      </div>
      <nav className="shell footer-page-links" aria-label="Footer navigation">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/research">Research</Link>
        <Link to="/experience">Experience</Link>
        <Link to="/apply">Apply</Link>
        <Link to="/resume">Resume</Link>
        <Link to="/skills">Skills</Link>
        <Link to="/open-source">Open source</Link>
        <Link to="/about">About</Link>
        <Link to="/learning">Learning</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Kamran Khan</span>
        <span>Full-stack development · AI engineering · Open source</span>
        <a href="#page-top">Back to top</a>
      </div>
    </footer>
  );
}
