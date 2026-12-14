import { Link } from 'react-router-dom';
import { profile, products } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="closing footer" aria-label="Contact and site links">
      <div className="wrap">
        <div className="closing__cta close--word">
          <div className="section-head">
            <h2>Have an AI product to ship?</h2>
            <p className="t-lead">I take on freelance, full-time and product work. Tell me what you are building.</p>
          </div>
          <a className="btn btn--primary btn--xl" href={`mailto:${profile.email}`}>
            Hire me
            <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8"/><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>
          </a>
          <p className="close__word" aria-hidden="true">Shivam.dev</p>
        </div>

        <div className="closing__links">
          <div className="grid">
            <div className="footer__col span-4">
              <a className="nav__logo" href="#top" aria-label="Back to top">
                <span className="mark" data-mark="stack" aria-hidden="true" />
                <span>Shivam.dev</span>
              </a>
              <p className="footer__lede">AI products, RAG pipelines and SaaS apps built for real users. Based in Pune, working worldwide.</p>
            </div>
            <div className="footer__col span-2">
              <h3>Site</h3>
              <Link to="/">Home</Link>
              <Link to="/products">Products</Link>
              <Link to="/portfolio">Portfolio</Link>
              <Link to="/blog">Blog</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
            </div>
            <div className="footer__col span-3">
              <h3>Products</h3>
              {products.slice(0, 5).map((p) => (
                <Link key={p.slug} to={`/products/${p.slug}`}>{p.name}</Link>
              ))}
            </div>
            <div className="footer__col span-3">
              <h3>Elsewhere</h3>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={profile.medium} target="_blank" rel="noreferrer">Medium</a>
            </div>
          </div>
          <div className="footer__legal">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <a href="#top">Privacy</a>
            <a href="#top">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
