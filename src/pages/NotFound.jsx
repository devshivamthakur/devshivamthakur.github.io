import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page">
      <section className="section notfound">
        <div className="wrap" style={{ display: 'grid', placeItems: 'center', gap: 'var(--s-4)' }}>
          <strong aria-hidden="true">404</strong>
          <h2>Page not found.</h2>
          <p className="muted">That page does not exist. The products and writing are still here.</p>
          <div className="btn-row">
            <Link className="btn btn--primary" to="/">Back to home</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
