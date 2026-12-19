import { Link } from 'react-router-dom';
import Glyph from './Glyph';
import '../styles/landing-hero.css';

export default function Hero() {
  return (
    <section id="hero" className="horizon-hero" aria-labelledby="hero-title">
      <div className="shell horizon-layout">
        <div className="horizon-copy">
          <div className="signal"><span aria-hidden="true" />Open to internships &amp; collaborations</div>
          <h1 id="hero-title" tabIndex={-1}>Kamran Khan<span>.</span></h1>
          <p className="motto">Built with purpose.</p>
          <p className="roles"><span>AI Engineer</span><span>Full-Stack Developer</span><span>Open-Source Contributor</span></p>
          <p className="statement">I’m a Computer Science student building AI systems, full‑stack applications, and developer tools.</p>
          <div className="horizon-actions">
            <Link className="button button-primary" to="/projects">Explore my work <Glyph name="arrowUpRight" size={19} /></Link>
            <Link className="button button-secondary" to="/contact"><Glyph name="mail" size={18} />Contact me</Link>
          </div>
          <nav className="shortcuts" aria-label="More ways to connect">
            <a href="https://github.com/kamran-nizamani" target="_blank" rel="noopener noreferrer"><Glyph name="github" size={18} />GitHub</a>
            <a href="https://www.linkedin.com/in/kamran-khan22" target="_blank" rel="noopener noreferrer"><Glyph name="linkedin" size={17} />LinkedIn</a>
            <a href="/Kamran-Khan-Resume.pdf" download="Kamran-Khan-Resume.pdf"><Glyph name="download" size={17} />Download Resume</a>
          </nav>
        </div>
        <div className="horizon-foot">
          <Link to="/#work-network" aria-label="Explore my work areas"><span className="scroll-arrow" aria-hidden="true"><Glyph name="down" size={17} /></span>Explore my work areas</Link>
          <span><Glyph name="book" size={16} />Computer Science · Sukkur IBA University</span>
          <Link to="/open-source"><Glyph name="merge" size={16} />Contributing to open source <Glyph name="arrowUpRight" size={15} /></Link>
        </div>
      </div>
    </section>
  );
}
