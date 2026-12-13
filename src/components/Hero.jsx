import { useEffect, useRef, useState } from 'react';
import { useMotionPreference } from '../hooks/useMotionPreference';
import Glyph from './Glyph';
import { Link } from 'react-router-dom';
export default function Hero() {
  const canvasRef = useRef(null);
  const reduceMotion = useMotionPreference();
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (reduceMotion || paused) return;
    const canvas = canvasRef.current;
    let cancelled = false,
      dispose = () => {};
    const start = () => {
      import('./hero3d')
        .then(({ createHeroScene }) => {
          if (cancelled || !canvas) return;
          try {
            dispose = createHeroScene(canvas);
          } catch {
            canvas.style.display = 'none';
          }
        })
        .catch(() => {
          if (canvas) canvas.style.display = 'none';
        });
    };
    const timer = window.setTimeout(start, 300);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      dispose();
    };
  }, [reduceMotion, paused]);
  return (
    <section className="hero-section" id="hero" aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <div className="availability">
            <span aria-hidden="true" />
            Open to internships &amp; collaborations
          </div>
          <h1 id="hero-title">
            Building Useful{' '}
            <span className="accent-text">
              <span className="keep-together">AI-Powered</span> Products
            </span>{' '}
            &amp; Developer Tools.
          </h1>
          <p className="hero-intro">
            I’m <strong>Kamran Khan</strong>, a Computer Science student and
            Full-Stack Developer interested in AI engineering, developer tools,
            and practical software systems.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/projects">
              <Glyph name="grid" size={18} /> View Projects
            </Link>
            <a
              className="button button-secondary"
              href="https://github.com/kamran-nizamani"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Glyph name="github" size={18} /> GitHub
            </a>
            <Link className="text-link" to="/contact">
              Contact Me
            </Link>
          </div>
          <div className="hero-foundation">
            <span className="eyebrow-muted">FROM IDEA TO IMPLEMENTATION</span>
            <span>
              Python <i /> TypeScript <i /> React <i /> Node.js
            </span>
          </div>
        </div>
        <div className="hero-portrait">
          <div className="portrait-orbit" aria-hidden="true">
            <div className="orbit-static orbit-one" />
            <div className="orbit-static orbit-two" />
            {!reduceMotion && !paused && <canvas ref={canvasRef} />}
          </div>
          <div className="portrait-grid" aria-hidden="true" />
          <div className="portrait-topline">
            <span className="eyebrow-muted">ENGINEER. LEARNER. BUILDER.</span>
            <span className="portrait-cross" aria-hidden="true">
              +
            </span>
          </div>
          <img
            className="portrait-photo"
            src="/profile.png"
            alt="Kamran Khan"
            width="640"
            height="960"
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
          {!reduceMotion && (
            <button
              className="motion-toggle"
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-label={
                paused
                  ? 'Enable background animation'
                  : 'Pause background animation'
              }
              title={
                paused
                  ? 'Enable background animation'
                  : 'Pause background animation'
              }
            >
              <Glyph name={paused ? 'play' : 'pause'} size={14} />
            </button>
          )}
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
      </div>
    </section>
  );
}
