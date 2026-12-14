import { Link, useParams } from 'react-router-dom';
import { products, portfolioProjects, useCases } from '../data/site.js';
import ProjectCard from '../components/ProjectCard.jsx';
import NotFound from './NotFound.jsx';

const allProjects = [...products, ...portfolioProjects];

export default function ProductDetail() {
  const { slug } = useParams();
  const project = allProjects.find((p) => p.slug === slug);
  if (!project) return <NotFound />;

  const isProduct = products.some((p) => p.slug === slug);
  const useCase = useCases.find((u) => u.id === project.category);
  const related = products
    .filter((p) => p.category === project.category && p.slug !== slug)
    .slice(0, 2);
  const links = project.links || {};

  return (
    <div className="page">
      <section className="section page-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to={isProduct ? '/products' : '/portfolio'}>
              {isProduct ? 'Products' : 'Portfolio'}
            </Link>
            <span>/</span>
            <span aria-current="page">{project.name}</span>
          </nav>

          <div className="detail-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-4)', marginBottom: 'var(--s-4)' }}>
                <span className="proj__icon" style={{ width: 64, height: 64, fontSize: 30 }} aria-hidden="true">
                  {project.icon}
                </span>
                {(project.badge || project.status) && (
                  <span className="proj__badge">{project.badge || project.status}</span>
                )}
              </div>
              <h1 className="detail-title">{project.name}</h1>
              <p className="lede">{project.tagline}</p>
              <p className="muted">{project.description}</p>
              <div className="btn-row" style={{ marginTop: 'var(--s-6)' }}>
                {links.live && (
                  <a className="btn btn--primary" href={links.live} target="_blank" rel="noreferrer">Launch app</a>
                )}
                {links.demo && (
                  <a className="btn btn--primary" href={links.demo} target="_blank" rel="noreferrer">Watch demo</a>
                )}
                {links.appStore && (
                  <a className="btn btn--primary" href={links.appStore} target="_blank" rel="noreferrer">Install app</a>
                )}
                {links.playStore && (
                  <a className="btn btn--primary" href={links.playStore} target="_blank" rel="noreferrer">Play Store</a>
                )}
                {links.github && (
                  <a className="btn btn--secondary" href={links.github} target="_blank" rel="noreferrer">View source</a>
                )}
              </div>
            </div>

            <dl className="detail-aside" style={{ margin: 0 }}>
              <div>
                <dt>Use case</dt>
                <dd>{project.useCase}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>
                  {useCase
                    ? `${useCase.icon} ${useCase.title}`
                    : project.categoryLabel || project.type || 'Independent project'}
                </dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{project.status || 'Current'}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>{project.year || 'Not specified'}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="wrap">
          <div className="detail-body">
            <h2>Overview</h2>
            <p className="lede">{project.longDescription || project.description}</p>

            <h2>Key features</h2>
            <ul className="feature-list">
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            <h2>Tech stack</h2>
            <ul className="stack">
              {project.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>

            {links.images && links.images.length > 0 && (
              <>
                <h2>Screenshots</h2>
                <div className="shots">
                  {links.images.map((src) => (
                    <img key={src} src={src} alt={`${project.name} screenshot`} loading="lazy" />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <p className="t-label">Keep reading</p>
              <h2>Related products.</h2>
            </div>
            <div className="card-grid-3" style={{ marginTop: 'var(--s-6)' }}>
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} to={`/products/${p.slug}`} showSkills />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
