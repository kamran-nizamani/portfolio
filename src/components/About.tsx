import Glyph from './Glyph';
import { Link } from 'react-router-dom';
import '../styles/about-page.css';

const research = [
  {
    "title": "Mimicking Human Emotions Using AI",
    "description": "I’m studying how sentiment analysis can help conversational models respond to emotion in text.",
  },
  {
    "title": "AI-Based Deepfake Detection",
    "description": "I’m comparing how convolutional networks and vision transformers identify signs of manipulation.",
  }
];

const skillGroups = [
  {
    "name": "Languages",
    "icon": "code",
    "items": [
      "Python",
      "JavaScript",
      "Java",
      "C++"
    ]
  },
  {
    "name": "Frontend",
    "icon": "grid",
    "items": [
      "React",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS"
    ]
  },
  {
    "name": "Backend and database",
    "icon": "database",
    "items": [
      "Node.js",
      "MySQL",
      "REST APIs"
    ]
  },
  {
    "name": "AI / ML",
    "icon": "layers",
    "items": [
      "TensorFlow",
      "Scikit-learn",
      "NLP",
      "Computer Vision"
    ]
  },
  {
    "name": "Security",
    "icon": "check",
    "items": [
      "Ethical Hacking",
      "Secure Coding",
      "Network Security Fundamentals"
    ]
  },
  {
    "name": "Tools",
    "icon": "terminal",
    "items": [
      "Git",
      "GitHub",
      "Vercel",
      "Linux"
    ]
  }
];

const coursework = [
  "Data Structures and Algorithms",
  "DBMS",
  "Machine Learning",
  "Web Engineering",
  "Cybersecurity"
];

function AboutChips({ items }: { items: string[] }) {
  return (
    <ul className="tech-tags about-chips">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export default function About() {
  return (
    <section className="section about-section about-profile" id="about" aria-label="About me details">
      <div className="shell about-profile__layout">
        <section aria-labelledby="about-research-title">
          <h2 id="about-research-title">Research interests</h2>
          <div className="about-profile__research">
            {research.map((item, index) => (
              <article className="about-notes about-profile__card" data-depth-card="about" key={item.title}>
                <p className="about-profile__status"><span aria-hidden="true">0{index + 1}</span> Supervised research</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section aria-labelledby="about-skills-title">
          <h2 id="about-skills-title">Skills</h2>
          <div className="about-profile__skills">
            {skillGroups.map((group) => (
              <article className="about-notes about-profile__card" data-depth-card="about" key={group.name}>
                <div className="about-profile__card-heading">
                  <Glyph name={group.icon} size={22} />
                  <h3>{group.name}</h3>
                </div>
                <AboutChips items={group.items} />
              </article>
            ))}
          </div>
        </section>
        <section aria-labelledby="about-education-title">
          <h2 id="about-education-title">Education</h2>
          <article className="about-notes about-profile__card about-profile__education" data-depth-card="about">
            <div className="about-profile__card-heading">
              <Glyph name="book" size={26} />
              <div>
                <h3>BS Computer Science</h3>
                <p>Sukkur IBA University</p>
                <p className="secondary-meta">Started in 2023 · Expected graduation in 2027</p>
              </div>
            </div>
            <div className="about-profile__coursework">
              <h4>Coursework</h4>
              <AboutChips items={coursework} />
            </div>
          </article>
        </section>
        <div className="about-links">
          <Link className="text-link" to="/experience">Experience</Link>
          <Link className="text-link" to="/skills">Technical skills</Link>
          <Link className="text-link" to="/learning">Coursework</Link>
          <Link className="text-link" to="/contact">Get in touch</Link>
        </div>
      </div>
    </section>
  );
}
