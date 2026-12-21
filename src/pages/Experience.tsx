import type { SkillSelection } from '../types';
import { Link } from 'react-router-dom';
import PageFrame from './PageFrame';
import Skills from '../components/Skills';
import Certifications from '../components/Certifications';
import { featuredProjects, moreProjects } from '../data/portfolio';

export default function Experience({ selectedSkill, onSelectSkill }: SkillSelection) {
  const engineeringWork = [...featuredProjects, moreProjects.find((project) => project.id === 'amanatvote')].filter(project => project != null);
  return (
    <PageFrame
      name="Experience"
      className="experience-page"
      title={<>From class <em>to code.</em></>}
      description="At university I’ve built search tools with classmates, worked on AI evaluation and contributed fixes to open-source libraries."
    >
      <div className="shell experience-intro" data-depth-card="experience">
        <div>
          <p className="section-kicker">Education</p>
          <h2>B.S. Computer Science</h2>
          <p>Sukkur IBA University</p>
          <p>Started in 2023 · Expected graduation in 2027</p>
        </div>
        <div>
          <p className="section-kicker">Team project</p>
          <h2>Full-stack development & applied AI</h2>
          <p>I worked on document extraction, Supabase integration and the search results interface for Intelligent Query.</p>
          <Link className="text-link" to="/research">Research interests</Link>
        </div>
      </div>
      <section className="shell experience-projects" aria-labelledby="engineering-experience-title">
        <h2 id="engineering-experience-title">Selected <em>work.</em></h2>
        {engineeringWork.map((project) => (
          <article className="experience-project-row" data-depth-card="experience" key={project.id}>
            <h3>{project.name}</h3>
            <p>{project.contribution}</p>
            <Link className="text-link" to={`/projects/${project.id}`} aria-label={`View ${project.name}`}>View project <span aria-hidden="true">↗</span></Link>
          </article>
        ))}
      </section>
      <Skills selectedSkill={selectedSkill} onSelectSkill={onSelectSkill} />
      <Certifications />
    </PageFrame>
  );
}
