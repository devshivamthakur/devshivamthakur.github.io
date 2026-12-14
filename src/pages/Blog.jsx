import { blogs, mediumProfile } from '../data/blog.js';
import { profile } from '../data/site.js';

export default function Blog() {
  return (
    <div className="page">
      <section className="section page-hero">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Writing</p>
            <h2>Engineering articles.</h2>
            <p className="lede">Practical notes on LLMs, RAG, agents and evaluation, published on Medium.</p>
          </div>
          <a
            className="card"
            href={mediumProfile.url}
            target="_blank"
            rel="noreferrer"
            style={{ maxWidth: 640, marginTop: 'var(--s-6)' }}
          >
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--s-4)' }}>
              <strong>{profile.name}</strong>
              <span className="mono muted">{mediumProfile.handle}</span>
            </span>
            <span className="muted">{blogs.length} articles · {mediumProfile.totalClaps} claps on Medium</span>
            <span className="link">Read on Medium</span>
          </a>
        </div>
      </section>

      <section className="section section--surface">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Archive</p>
            <h2>All articles.</h2>
          </div>
          <div className="blog-list" style={{ marginTop: 'var(--s-6)' }}>
            {blogs.map((b) => (
              <a
                key={b.slug}
                href={`${mediumProfile.url}/${b.slug}`}
                target="_blank"
                rel="noreferrer"
              >
                <span className="meta">
                  <span>{b.date}</span>
                  <span>{b.readingTime} read</span>
                  <span>{b.claps} claps</span>
                </span>
                <h4>{b.title}</h4>
                <p>{b.excerpt}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
