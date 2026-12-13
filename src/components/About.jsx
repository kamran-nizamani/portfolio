import Glyph from './Glyph';
import { Link } from 'react-router-dom';
export default function About() {
  return (
    <section
      className="section about-section"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="shell about-grid">
        <div className="about-copy">
          <p className="section-kicker">A LITTLE ABOUT ME</p>
          <h2 id="about-title">
            Curious about the problem.
            <br />
            <span className="accent-text">Careful with the solution.</span>
          </h2>
          <p>
            I’m Kamran, a Computer Science student at{' '}
            <strong>Sukkur IBA University</strong> and a Full-Stack Developer
            based in Sukkur, Pakistan.
          </p>
          <p>
            My interests sit at the intersection of web development, AI, and
            data science. I enjoy connecting interfaces, APIs, and data into
            software people can actually use.
          </p>
          <p>
            Open-source work gives me a place to learn from established
            codebases, investigate bugs, and contribute changes that others can
            review.
          </p>
          <div className="about-links">
            <Link className="button button-secondary button-small" to="/experience">Experience &amp; skills</Link>
            <Link
              className="button button-secondary button-small"
              to="/contact"
            >
              Work with me
            </Link>
          </div>
        </div>
        <div className="about-notes">
          <div className="about-note" data-depth-card="about">
            <Glyph name="book" size={22} />
            <div>
              <span className="eyebrow-muted">EDUCATION</span>
              <h3>B.S. Computer Science</h3>
              <p>Sukkur IBA University</p>
              <span className="secondary-meta">
                2023–2027 · Expected graduation
              </span>
            </div>
          </div>
          <div className="about-note" data-depth-card="about">
            <Glyph name="layers" size={22} />
            <div>
              <span className="eyebrow-muted">DEVELOPMENT</span>
              <h3>Frontend to backend</h3>
              <p>
                React interfaces, typed APIs, databases, and the systems that
                connect them.
              </p>
            </div>
          </div>
          <div className="about-note" data-depth-card="about">
            <Glyph name="terminal" size={22} />
            <div>
              <span className="eyebrow-muted">EXPLORING</span>
              <h3>AI &amp; data science</h3>
              <p>
                NLP, LLM integrations, explainable evaluation, and document
                search. Academic interests include emotion-aware NLP and
                deepfake detection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
