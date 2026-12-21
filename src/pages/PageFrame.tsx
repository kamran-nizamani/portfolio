import { Link, useLocation } from 'react-router-dom';
import ChapterRoute from '../components/ChapterRoute';

export default function PageFrame({ name, title, description, className = '', children }: {
  name: string; title: React.ReactNode; description: string; className?: string; children: React.ReactNode;
}) {
  const { pathname } = useLocation();
  return (
    <div className={`page-view ${className}`} data-page={pathname.split('/')[1].toLowerCase()}>
      <header className="page-intro shell">
        <nav className="page-breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li><span aria-current="page">{name}</span></li>
          </ol>
        </nav>
        <h1 tabIndex={-1}>{title}</h1>
        <p className="page-intro-description">{description}</p>
      </header>
      <div className="shell"><ChapterRoute /></div>
      <div className="page-content">{children}</div>
    </div>
  );
}
