import { Link } from 'react-router-dom';
import FeatureScene from '../components/FeatureScene';
import ContinuousFlow from '../components/ContinuousFlow';
import { pageFeatureFlows } from '../data/featureFlows';

const pageScenes = {
  Projects: 'projects',
  Research: 'research',
  'Open source': 'open-source',
  Skills: 'skills',
  Learning: 'skills',
  Experience: 'experience',
  Contact: 'contact',
  Apply: 'contact',
  About: 'about',
  Résumé: 'resume',
};

export default function PageFrame({
  name,
  title,
  description,
  className = '',
  sceneVariant = pageScenes[name],
  children,
}) {
  const flow = pageFeatureFlows[name];

  return (
    <div className={`page-view ${className}${flow ? ' has-page-flow' : ''}`}>
      <header className={`page-intro shell${sceneVariant ? ' has-feature-scene' : ''}`}>
        <nav className="page-breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">{name}</span>
            </li>
          </ol>
        </nav>
        <p className="section-kicker">{name}</p>
        <h1 tabIndex={-1}>{title}</h1>
        <p className="page-intro-description">{description}</p>
        {sceneVariant && (
          <FeatureScene variant={sceneVariant} className="feature-scene-page" />
        )}
      </header>
      {flow && (
        <div className="feature-flow-page shell">
          <ContinuousFlow steps={flow.steps} label={flow.label} compact />
        </div>
      )}
      <div className="page-content">{children}</div>
    </div>
  );
}
