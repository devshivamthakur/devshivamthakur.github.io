import { useState } from 'react';
import { products, useCases } from '../data/site.js';
import ProjectCard from '../components/ProjectCard.jsx';

export default function Products() {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all'
    ? products
    : products.filter((p) => p.category === filter);

  return (
    <div className="page">
      <section className="section page-hero">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Products</p>
            <h2>Software I have put into production.</h2>
            <p className="lede">Every product here has a live link, readable code and a real use case. Filter by category to narrow the list.</p>
          </div>
          <div className="filter-row">
            <button
              type="button"
              className={`filter-chip${filter === 'all' ? ' is-active' : ''}`}
              onClick={() => setFilter('all')}
              aria-pressed={filter === 'all'}
            >
              All ({products.length})
            </button>
            {useCases.map((u) => {
              const count = products.filter((p) => p.category === u.id).length;
              if (count === 0) return null;
              return (
                <button
                  key={u.id}
                  type="button"
                  className={`filter-chip${filter === u.id ? ' is-active' : ''}`}
                  onClick={() => setFilter(u.id)}
                  aria-pressed={filter === u.id}
                >
                  <span aria-hidden="true">{u.icon}</span> {u.title} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Catalogue</p>
            <h2>Products by use case.</h2>
          </div>
          <div className="card-grid-3" style={{ marginTop: 'var(--s-6)' }}>
            {filtered.map((p) => (
              <ProjectCard
                key={p.slug}
                project={p}
                to={`/products/${p.slug}`}
                showSkills
              />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="muted" style={{ marginTop: 'var(--s-5)' }}>No products in this category yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}
