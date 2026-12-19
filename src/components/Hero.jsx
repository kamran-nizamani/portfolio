import { Link } from 'react-router-dom';
import Glyph from './Glyph';
import ChapterRoute from './ChapterRoute';
import '../styles/landing-hero.css';

export default function Hero() {
  return (
    <section id="hero" className="horizon-hero" aria-labelledby="hero-title">
      <div className="shell horizon-layout">
        <div className="horizon-copy">
          <div className="signal"><span aria-hidden="true" />Open to internships &amp; collaborations</div>
          <div className="signature">
            <h1 id="hero-title" tabIndex={-1}>Kamran <em>Khan.</em></h1>
            <p className="byline"><span>AI Engineer</span><br /><span>Full-Stack Developer</span><br /><span>Open-Source Contributor</span></p>
          </div>
          <p className="statement">I study Computer Science at Sukkur IBA University. I build tools that help developers review code, evaluate AI agents and search documents.</p>
          <div className="horizon-actions">
            <Link className="button button-primary" to="/projects">View projects <Glyph name="arrowUpRight" size={19} /></Link>
            <Link className="button button-secondary" to="/contact"><Glyph name="mail" size={18} />Contact me</Link>
          </div>
          <nav className="shortcuts" aria-label="More ways to connect">
            <a href="https://github.com/kamran-nizamani" target="_blank" rel="noopener noreferrer"><Glyph name="github" size={17} />GitHub</a>
            <a href="https://www.linkedin.com/in/kamran-khan22" target="_blank" rel="noopener noreferrer"><Glyph name="linkedin" size={16} />LinkedIn</a>
            <a href="/Kamran-Khan-Resume.pdf" download="Kamran-Khan-Resume.pdf"><Glyph name="download" size={16} />Download CV</a>
          </nav>
        </div>
        <ChapterRoute />
      </div>
    </section>
  );
}
