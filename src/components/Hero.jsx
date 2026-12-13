import Glyph from './Glyph';
import HomeNetwork from './HomeNetwork';
import { Link } from 'react-router-dom';
import '../styles/landing-hero.css';

export default function Hero() {
  return (
    <section className="hero-section landing-hero" id="hero" aria-labelledby="hero-title">
      <div className="shell landing-hero__grid">
        <div className="landing-hero__copy">
          <div className="availability"><span aria-hidden="true" />Open to internships &amp; collaborations</div>
          <div className="landing-hero__signature">
            <div className="landing-signature-mark" aria-hidden="true">
              <span className="landing-signature-mark__ring landing-signature-mark__ring--one" />
              <span className="landing-signature-mark__ring landing-signature-mark__ring--two" />
              <span className="landing-signature-mark__core">K<span>.</span></span>
              <span className="landing-signature-mark__spark" />
            </div>
            <div className="landing-signature-copy">
              <span className="landing-signature-kicker">Welcome to my portfolio</span>
              <span>Ideas <b aria-hidden="true">→</b> Code <b aria-hidden="true">→</b> Impact</span>
              <span className="landing-signature-track" aria-hidden="true"><i /></span>
            </div>
          </div>
          <div className="landing-hero__identity">
            <img src="/profile.png" alt="Kamran Khan" width="408" height="612" fetchPriority="high" decoding="async" />
            <div><strong>Kamran Khan</strong><span>Computer Science · Sukkur IBA University</span></div>
          </div>
          <h1 id="hero-title">Kamran Khan.<span>Built with purpose.</span></h1>
          <p className="hero-positioning">AI Engineer | Full-Stack Developer | Open-Source Contributor</p>
          <p className="hero-intro">I’m a Computer Science student and Full-Stack Developer interested in AI engineering, developer tools, and practical software systems. Explore the work, decisions, and code behind my projects.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/projects">Explore my work</Link>
            <Link className="button button-secondary" to="/contact">Contact me</Link>
            <a className="button button-quiet hero-resume-link" href="/Kamran-Khan-Resume.pdf" download="Kamran-Khan-Resume.pdf">Download Resume</a>
          </div>
          <nav className="hero-secondary-actions" aria-label="More ways to connect">
            <Link className="text-link" to="/apply">Apply for a Job</Link>
            <Link className="text-link" to="/apply#contact">Hire Me</Link>
            <a className="text-link hero-github" href="https://github.com/kamran-nizamani" target="_blank" rel="noopener noreferrer"><Glyph name="github" size={18} /> GitHub</a>
          </nav>
          <div className="hero-foundation">
            <span className="eyebrow-muted">FROM IDEA TO IMPLEMENTATION</span>
            <ul className="hero-stack" aria-label="Selected technologies">
              {['Python', 'TypeScript', 'React', 'Node.js'].map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </div>
          <Link className="text-link landing-hero__more" to="/#home-work-title">Explore the full portfolio <span aria-hidden="true">↓</span></Link>
        </div>
        <div className="landing-hero__visual"><HomeNetwork /></div>
      </div>
      <div className="shell hero-footline landing-hero__footline">
        <span><Glyph name="book" size={16} /> Computer Science · Sukkur IBA University</span>
        <Link to="/open-source"><Glyph name="merge" size={16} /> Contributing to open source</Link>
        <Link to="/#work-network"><Glyph name="branch" size={16} /> Explore my work areas</Link>
      </div>
    </section>
  );
}
