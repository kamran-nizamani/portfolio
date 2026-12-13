import { certificates } from '../data/portfolio';
import Glyph from './Glyph';
export default function Certifications() {
  return (
    <section
      className="section learning-section"
      id="certifications"
      aria-labelledby="learning-title"
    >
      <div className="shell learning-grid">
        <div>
          <p className="section-kicker">CONTINUOUS LEARNING</p>
          <h2 id="learning-title">
            Learning beyond the classroom<span className="accent-text">.</span>
          </h2>
          <p>Coursework across AI, data analysis, and cybersecurity.</p>
          <span className="learning-count">
            {certificates.length} completed courses in my learning record
          </span>
        </div>
        <div className="course-list">
          {certificates.map((cert) => (
            <article className="course-row" data-depth-card="course" key={cert.id}>
              <div className="course-icon">
                <Glyph name="book" size={20} />
              </div>
              <div>
                <h3>{cert.title}</h3>
                <p>{cert.provider}</p>
                <time>{cert.date}</time>
              </div>
              {cert.url && (
                <a
                  className="text-link"
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View certificate
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
