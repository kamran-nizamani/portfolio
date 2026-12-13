import { Link } from 'react-router-dom';

export default function PageFrame({ name, title, description, children }) {
  return (
    <div className="page-view">
      <header className="page-intro shell">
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
      </header>
      <div className="page-content">{children}</div>
    </div>
  );
}
