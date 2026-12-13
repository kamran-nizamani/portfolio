import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { featuredProjects, moreProjects } from '../data/portfolio';
import Glyph from './Glyph';
import { skillEvidence } from '../data/experiences';

const imageSizes = {
  agentiq: { width: 1348, height: 926 },
  repopilot: { width: 1348, height: 926 },
  intelligentquery: { width: 1363, height: 936 },
  apiforge: { width: 1440, height: 900 },
  amanatvote: { width: 1363, height: 936 },
};

export function Tags({ items }) {
  return (
    <ul className="tech-tags" aria-label="Technology stack">
      {items.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}
export function ProjectActions({
  project,
  onDiscussProject,
  showCaseStudy = false,
}) {
  return (
    <div className="project-actions">
      {showCaseStudy && (
        <Link
          className="button button-primary button-small"
          to={`/projects/${project.id}`}
          aria-label={`View ${project.name} case study`}
        >
          <Glyph name="book" size={17} /> View case study
        </Link>
      )}
      <a
        className="button button-secondary button-small"
        href={project.repo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={'View ' + project.name + ' on GitHub'}
      >
        <Glyph name="github" size={17} /> GitHub
      </a>
      {project.demo && (
        <a
          className="button button-quiet button-small"
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={'Open ' + project.name + ' live demo'}
        >
          <Glyph name="external" size={16} /> Live demo
        </a>
      )}
      {onDiscussProject && (
        <button
          type="button"
          className="button button-quiet button-small"
          onClick={() => onDiscussProject(project.id)}
          aria-label={'Discuss ' + project.name}
        >
          <Glyph name="mail" size={16} /> Discuss this project
        </button>
      )}
    </div>
  );
}

export function PreviewDialog({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog
      className="preview-dialog"
      data-lenis-prevent
      ref={ref}
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) ref.current?.close();
      }}
      aria-labelledby="preview-title"
    >
      <div className="preview-dialog-head">
        <div>
          <p className="section-kicker">{project.imageLabel}</p>
          <h2 id="preview-title">{project.name}</h2>
        </div>
        <button
          type="button"
          className="icon-button"
          onClick={() => ref.current?.close()}
          aria-label="Close project preview"
        >
          <Glyph name="close" />
        </button>
      </div>
      <img
        src={project.image}
        alt={
          project.imageAlt || project.name + ' actual application screenshot'
        }
        width={imageSizes[project.id]?.width}
        height={imageSizes[project.id]?.height}
      />
      <p className="preview-caption">
        {project.notice || 'Screenshot of the actual project interface.'}
      </p>
      <ProjectActions project={project} />
    </dialog>
  );
}
export function ProjectImage({ project, onPreview, fullSize = false }) {
  return (
    <button
      className={
        'project-preview preview-' +
        project.id +
        (fullSize ? ' project-preview-full' : '')
      }
      type="button"
      onClick={() => onPreview(project)}
      aria-label={'Enlarge ' + project.name + ' screenshot'}
      aria-haspopup="dialog"
    >
      <span className="preview-chrome">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{project.imageLabel}</span>
        <Glyph name="plus" size={16} />
      </span>
      <span className="project-image-wrap">
        <img
          src={project.image}
          alt={project.imageAlt || project.name + ' application interface'}
          loading={fullSize ? 'eager' : 'lazy'}
          decoding="async"
          width={imageSizes[project.id]?.width}
          height={imageSizes[project.id]?.height}
        />
      </span>
      <span className="preview-hint">
        View actual interface <Glyph name="plus" size={14} />
      </span>
    </button>
  );
}
function FeaturedCard({ project, onPreview, onDiscussProject, matchedSkill }) {
  return (
    <article
      id={'project-' + project.id}
      className={
        'featured-card project-' +
        project.id +
        (matchedSkill ? ' has-skill-evidence' : '')
      }
      aria-labelledby={project.id + '-title'}
    >
      <div className="featured-visual">
        <ProjectImage project={project} onPreview={onPreview} />
        <p className="visual-caption">
          <span className="small-line" aria-hidden="true" />
          {project.tagline}
        </p>
      </div>
      <div className="featured-copy">
        {matchedSkill && (
          <p className="project-skill-match">
            <Glyph name="check" size={15} /> {matchedSkill} evidence
          </p>
        )}
        <div className="project-category">
          <span>{project.category}</span>
          {project.team && <span className="subtle-tag">Team project</span>}
        </div>
        <h3 id={project.id + '-title'} tabIndex={-1}>
          {project.name}
        </h3>
        <p className="project-problem">{project.problem}</p>
        <p className="project-built">{project.built}</p>
        <div className="contribution-note">
          <span>MY CONTRIBUTION</span>
          <p>{project.contribution}</p>
        </div>
        <Tags items={project.tags} />
        <ProjectActions
          project={project}
          onDiscussProject={onDiscussProject}
          showCaseStudy
        />
      </div>
    </article>
  );
}
export default function Projects({
  selectedSkill,
  onClearSkill,
  onDiscussProject,
}) {
  const [preview, setPreview] = useState(null);
  const projectsHeadingRef = useRef(null);
  const matchingIds = new Set(
    skillEvidence[selectedSkill]?.entries?.map((entry) => entry.projectId) ||
      [],
  );
  return (
    <>
      <section
        className="section projects-section"
        id="projects"
        aria-labelledby="projects-title"
      >
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="section-kicker">SELECTED WORK</p>
              <h2 id="projects-title" ref={projectsHeadingRef} tabIndex={-1}>
                Ideas, built into software<span className="accent-text">.</span>
              </h2>
            </div>
            <p>
              Three projects exploring AI, developer workflows, and practical
              search systems.
            </p>
          </div>
          {selectedSkill && (
            <div className="project-evidence-banner">
              <p>
                <Glyph name="code" size={18} /> Related project evidence for{' '}
                <strong>{selectedSkill}</strong>
              </p>
              {onClearSkill && (
                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    projectsHeadingRef.current?.focus({ preventScroll: true });
                    onClearSkill();
                  }}
                >
                  Clear technology selection
                </button>
              )}
            </div>
          )}
          <div className="featured-list">
            {featuredProjects.map((project) => (
              <FeaturedCard
                key={project.id}
                project={project}
                onPreview={setPreview}
                onDiscussProject={onDiscussProject}
                matchedSkill={
                  matchingIds.has(project.id) ? selectedSkill : null
                }
              />
            ))}
          </div>
        </div>
      </section>
      <section
        className="section more-section"
        id="more-projects"
        aria-labelledby="more-title"
      >
        <div className="shell">
          <div className="section-heading compact">
            <div>
              <p className="section-kicker">MORE TO EXPLORE</p>
              <h2 id="more-title">Other projects</h2>
            </div>
            <a
              className="text-link"
              href="https://github.com/kamran-nizamani"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Glyph name="github" size={17} /> All repositories
            </a>
          </div>
          <div className="more-grid">
            {moreProjects.map((project) => (
              <article
                id={'project-' + project.id}
                className={
                  'more-card' +
                  (matchingIds.has(project.id) ? ' has-skill-evidence' : '')
                }
                key={project.id}
                aria-labelledby={project.id + '-title'}
              >
                <ProjectImage project={project} onPreview={setPreview} />
                <div className="more-copy">
                  {matchingIds.has(project.id) && (
                    <p className="project-skill-match">
                      <Glyph name="check" size={15} /> {selectedSkill} evidence
                    </p>
                  )}
                  <p className="project-category">{project.category}</p>
                  <h3 id={project.id + '-title'} tabIndex={-1}>
                    {project.name}
                  </h3>
                  <p className="project-problem">{project.problem}</p>
                  <p>{project.built}</p>
                  <div className="contribution-note">
                    <span>MY CONTRIBUTION</span>
                    <p>{project.contribution}</p>
                  </div>
                  <Tags items={project.tags.slice(0, 4)} />
                  <ProjectActions
                    project={project}
                    onDiscussProject={onDiscussProject}
                    showCaseStudy
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {preview && (
        <PreviewDialog project={preview} onClose={() => setPreview(null)} />
      )}
    </>
  );
}
