import { Link } from 'react-router-dom';
import PageFrame from './PageFrame';
import Skills from '../components/Skills';
import Certifications from '../components/Certifications';
import { featuredProjects, moreProjects } from '../data/portfolio';

export default function Experience({ selectedSkill, onSelectSkill }) {
  const engineeringWork = [...featuredProjects, moreProjects.find((project) => project.id === 'amanatvote')];
  return (
    <PageFrame
      name="Experience"
      className="experience-page"
      title="Experience, built through practice."
      description="Software projects, open-source contributions and Computer Science studies. Explore the work behind the skills."
    >
      <div className="shell experience-intro" data-depth-card="experience">
        <div>
          <p className="section-kicker">Education</p>
          <h2>B.S. Computer Science</h2>
          <p>Sukkur IBA University</p>
          <p>2023–2027 · Expected graduation</p>
        </div>
        <div>
          <p className="section-kicker">Direction</p>
          <h2>Practical systems. Continuous learning.</h2>
          <p>Full-stack development, AI engineering and data science, with hands-on learning through software projects and open-source work.</p>
          <Link className="text-link" to="/research">Explore my research interests</Link>
        </div>
      </div>
      <section className="shell experience-projects" aria-labelledby="engineering-experience-title">
        <h2 id="engineering-experience-title">Selected engineering work</h2>
        {engineeringWork.map((project) => (
          <article className="experience-project-row" data-depth-card="experience" key={project.id}>
            <h3>{project.name}</h3>
            <p>{project.contribution}</p>
            <Link className="text-link" to={`/projects/${project.id}`}>Explore project</Link>
          </article>
        ))}
      </section>
      <Skills selectedSkill={selectedSkill} onSelectSkill={onSelectSkill} />
      <Certifications />
    </PageFrame>
  );
}
