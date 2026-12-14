import { Link } from 'react-router-dom';
import { experience, profile, skills } from '../data/site.js';

export default function About() {
  return (
    <div className="page">
      <header className="nav">
        <div className="wrap nav__bar">
          <Link to="/" className="nav__logo" aria-label={`${profile.brand} home`}>
            <span className="mark" data-mark="stack" aria-hidden="true" />
            <span>{profile.brand}</span>
          </Link>
          <nav className="nav__links" aria-label="Main">
            <Link className="nav__link" to="/">Home</Link>
            <Link className="nav__link" to="/products">Products</Link>
            <Link className="nav__link" to="/portfolio">Portfolio</Link>
            <Link className="nav__link" to="/blog">Blog</Link>
            <Link className="nav__link" to="/contact">Contact</Link>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary btn--sm" href={profile.resume} target="_blank" rel="noreferrer">
              Download résumé
            </a>
          </div>
        </div>
      </header>

      <section className="section page-hero">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">About</p>
            <h2>GenAI engineer and full stack developer.</h2>
            <p className="lede">I am {profile.name}, based in {profile.location}. I build RAG pipelines, LangGraph agents and the web and mobile apps around them, and take each one from first commit to a live system.</p>
          </div>
          <div className="btn-row" style={{ marginTop: 'var(--s-6)' }}>
            <Link className="btn btn--primary" to="/contact">Send a message</Link>
            <a className="btn btn--secondary" href={profile.resume} target="_blank" rel="noreferrer">
              Download résumé
            </a>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">At a glance</p>
            <h2>Numbers behind the work.</h2>
          </div>
          <div className="stats-row">
            {profile.stats.map((s) => (
              <div className="stat-cell" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Toolkit</p>
            <h2>Skills by area.</h2>
            <p className="lede">The tools I reach for, grouped by the job they do.</p>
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

      <section className="section section--surface">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">How I work</p>
            <h2>What I care about.</h2>
          </div>
          <div className="card-grid-3" style={{ marginTop: 'var(--s-6)' }}>
            <article className="card">
              <h3>Ship to production.</h3>
              <p>Every project here has a live link and code you can read. A demo that stays in a notebook does not count.</p>
            </article>
            <article className="card">
              <h3>Ground the answers.</h3>
              <p>Retrieval, citations and evaluation keep assistants honest. I measure a change before I claim it works.</p>
            </article>
            <article className="card">
              <h3>Own the whole path.</h3>
              <p>Architecture, backend, frontend, deployment and docs. I stay with a product until people are using it.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Experience</p>
            <h2>Where I have worked.</h2>
            <p className="lede">Roles in GenAI engineering, backend systems and mobile products.</p>
          </div>
          <div className="timeline" style={{ marginTop: 'var(--s-7)' }}>
            {experience.map((job) => (
              <article className="timeline__item" key={`${job.company}-${job.period}`}>
                <p className="timeline__when">{job.period}</p>
                <h3>{job.company}</h3>
                <p className="timeline__role">{job.role}</p>
                <p className="muted">{job.location}</p>
                <ul>
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--inverse">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Contact</p>
            <h2>Start a conversation.</h2>
            <p className="lede">Open to freelance builds and full-time roles. Tell me what you are working on.</p>
          </div>
          <div className="btn-row" style={{ marginTop: 'var(--s-6)' }}>
            <Link className="btn btn--primary" to="/contact">Send a message</Link>
            <a className="btn btn--secondary" href={`mailto:${profile.email}`}>Email me</a>
          </div>
        </div>
      </section>
    </div>
  );
}
