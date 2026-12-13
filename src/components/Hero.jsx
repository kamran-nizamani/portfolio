import Glyph from './Glyph';
import { Link } from 'react-router-dom';
export default function Hero() {
  return (
    <section className="hero-section" id="hero" aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <div className="availability">
            <span aria-hidden="true" />
            Open to internships &amp; collaborations
          </div>
          <h1 id="hero-title">
            <span className="hero-name-first">Kamran</span>{' '}
            <span className="hero-name-last">Khan</span>
          </h1>
          <p className="hero-positioning">
            AI Engineer | Full-Stack Developer | Open-Source Contributor
          </p>
          <p className="hero-intro">
            I’m <strong>Kamran Khan</strong>, a Computer Science student and
            Full-Stack Developer interested in AI engineering, developer tools,
            and practical software systems.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/projects">
              Explore Projects
            </Link>
            <Link className="button button-secondary" to="/contact">
              Contact Me
            </Link>
            <a
              className="button button-quiet hero-resume-link"
              href="/Kamran-Khan-Resume.pdf"
              download="Kamran-Khan-Resume.pdf"
            >
              Download Resume
            </a>
          </div>
          <nav className="hero-secondary-actions" aria-label="More ways to connect">
            <Link className="text-link" to="/apply">
              Apply for a Job
            </Link>
            <Link className="text-link" to="/apply#contact">
              Hire Me
            </Link>
            <a
              className="text-link hero-github"
              href="https://github.com/kamran-nizamani"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Glyph name="github" size={18} /> GitHub
            </a>
          </nav>
          <div className="hero-foundation">
            <span className="eyebrow-muted">FROM IDEA TO IMPLEMENTATION</span>
            <ul className="hero-stack" aria-label="Selected technologies">
              {['Python', 'TypeScript', 'React', 'Node.js'].map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="hero-portrait" data-depth-card="portrait">
          <div className="portrait-orbit" aria-hidden="true">
            <div className="orbit-static orbit-one" />
            <div className="orbit-static orbit-two" />
          </div>
          <div className="portrait-topline">
            <span className="eyebrow-muted">ENGINEER. LEARNER. BUILDER.</span>
          </div>
          <img
            className="portrait-photo"
            src="/profile.png"
            alt="Kamran Khan"
            width="408"
            height="612"
            fetchpriority="high"
            decoding="async"
          />
          <div className="portrait-caption">
            <div>
              <strong>Kamran Khan</strong>
              <span>
                <Glyph name="pin" size={14} /> Sukkur, Pakistan
              </span>
            </div>
            <span className="portrait-monogram" aria-hidden="true">
              KK
            </span>
          </div>
        </div>
      </div>
      <div className="shell hero-footline">
        <span>
          <Glyph name="book" size={16} /> Computer Science · Sukkur IBA
          University
        </span>
        <Link to="/open-source">
          <Glyph name="merge" size={16} /> Contributing to open source
        </Link>
        <Link to="/#work-network">
          <Glyph name="branch" size={16} /> Explore my work areas
        </Link>
      </div>
    </section>
  );
}
