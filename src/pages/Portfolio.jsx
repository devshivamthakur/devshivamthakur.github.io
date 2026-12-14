import { useState } from 'react';
import { products, portfolioProjects, skills } from '../data/site.js';
import ProjectCard from '../components/ProjectCard.jsx';

const types = ['All', ...new Set(portfolioProjects.map((p) => p.type))];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  const all = [...products, ...portfolioProjects];
  const shown = filter === 'All' ? all : all.filter((p) => p.type === filter);

  return (
    <div className="page">
      <section className="section page-hero">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Portfolio</p>
            <h2>A record of shipped work.</h2>
            <p className="lede">Enterprise platforms, published apps and open-source RAG tooling. Every entry has a link you can follow.</p>
          </div>
          <div className="filter-row">
            {types.map((t) => (
              <button
                key={t}
                type="button"
                className={`filter-chip${filter === t ? ' is-active' : ''}`}
                onClick={() => setFilter(t)}
                aria-pressed={filter === t}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Projects</p>
            <h2>Products and platforms.</h2>
          </div>
          <div className="card-grid-3" style={{ marginTop: 'var(--s-6)' }}>
            {shown.map((p) => (
              <ProjectCard
                key={p.slug}
                project={p}
                to={p.category ? `/products/${p.slug}` : undefined}
                showSkills
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Toolkit</p>
            <h2>Skills by area.</h2>
            <p className="lede">The technologies behind the work above, grouped by what they do.</p>
          </div>
          <div className="card-grid-2" style={{ marginTop: 'var(--s-6)' }}>
            {Object.entries(skills).map(([group, tags]) => (
              <article className="card" key={group}>
                <h3>{group}</h3>
                <ul className="stack" style={{ marginTop: 'var(--s-4)' }}>
                  {tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
