import type { SkillSelection } from '../types';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import HomeNetwork from '../components/HomeNetwork';
import Skills from '../components/Skills';
import Glyph from '../components/Glyph';
import HomeContributions from '../components/HomeContributions';
import FeatureScene from '../components/FeatureScene';
import ProjectStage from '../components/ProjectStage';
import { moreProjects } from '../data/portfolio';
import '../styles/home-premium.css';

const researchProject = moreProjects.find((project) => project.id === 'amanatvote');

const destinations = [
  {
    path: '/skills',
    depth: 'skill',
    icon: 'code',
    title: 'Technical skills',
    description:
      'The code behind my Python, React and database work.',
  },
  {
    path: '/open-source',
    depth: 'contribution',
    icon: 'merge',
    title: 'Open-source contributions',
    description:
      'Pull requests for Docling and Transformers.',
  },
  {
    path: '/about',
    depth: 'about',
    icon: 'book',
    title: 'About me',
    description:
      'My degree, research interests and coursework.',
  },
  {
    path: '/learning',
    depth: 'course',
    icon: 'layers',
    title: 'Coursework',
    description: 'Coursework across AI, data analysis, and cybersecurity.',
  },
];

export default function Home({ selectedSkill, onSelectSkill }: SkillSelection) {
  return (
    <div className="home-page">
      <Hero />
      <ProjectStage />
      <HomeNetwork />
      <HomeContributions />
      {researchProject && (
        <section
          className="section home-research"
          aria-labelledby="home-research-title"
        >
          <div className="shell">
            <div className="home-research-card" data-depth-card="research">
              <div className="home-research-copy has-feature-scene">
                <p className="section-kicker">Academic research prototype</p>
                <h2 id="home-research-title">{researchProject.name}</h2>
                <FeatureScene variant="research" className="feature-scene-research" />
                <p className="home-research-problem">{researchProject.problem}</p>
                <p className="home-research-scope">{researchProject.scope}</p>
                <Link className="button button-secondary" to="/research">
                  Explore research
                </Link>
              </div>
              <Link
                className="home-research-image"
                to="/research"
                aria-label={`Explore ${researchProject.name} research`}
              >
                <img
                  src={researchProject.image ?? undefined}
                  alt={`${researchProject.name} actual public interface`}
                  width="1363"
                  height="936"
                  loading="lazy"
                  decoding="async"
                />
                <span>{researchProject.imageLabel}</span>
              </Link>
            </div>
          </div>
        </section>
      )}
      <Skills selectedSkill={selectedSkill} onSelectSkill={onSelectSkill} />
      <section className="shell horizon-bio" aria-labelledby="horizon-about">
        <img src="/profile.png" loading="lazy" width="100" height="100" alt="Kamran Khan" />
        <div><p className="section-kicker">ABOUT ME</p><h2 id="horizon-about">From Sukkur, <em>Pakistan.</em></h2>
        <p>At Sukkur IBA University, I’m studying Computer Science and researching how models read emotion in text and spot manipulated media. I expect to graduate in 2027.</p>
        <Link className="text-link" to="/about">More about me <Glyph name="arrowUpRight" size={17} /></Link></div>
      </section>
      <section
        className="section home-explore"
        aria-labelledby="home-explore-title"
      >
        <div className="shell">
          <div className="section-heading compact">
            <div>
              <p className="section-kicker">BEYOND THE PROJECTS</p>
              <h2 id="home-explore-title">More to <em>explore.</em></h2>
            </div>
          </div>
          <div className="home-destinations">
            {destinations.map((item) => (
              <Link className="home-destination" data-depth-card={item.depth} to={item.path} key={item.path}>
                <Glyph name={item.icon} size={24} />
                <div>
                  <h3>{item.title} <Glyph name="arrowUpRight" size={16} /></h3>
                  <p>{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section
        className="home-contact shell"
        data-depth-card="contact"
        aria-labelledby="home-contact-title"
      >
        <div>
          <p className="section-kicker">LET’S CONNECT</p>
          <h2 id="home-contact-title">What are you <em>building?</em></h2>
          <p>
            I’m based in Sukkur and open to remote work, internships and collaborations.
          </p>
        </div>
        <div className="contact-actions">
          <Link className="button button-primary" to="/contact">
            Start a conversation <Glyph name="mail" size={18} />
          </Link>
          <div>
            <Link to="/apply">Discuss a role <Glyph name="arrowUpRight" size={15} /></Link>
            <Link to="/apply#contact">Send a project brief <Glyph name="arrowUpRight" size={15} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
