import { useState } from 'react';
import { profile } from '../data/site.js';

export default function Contact() {
  const [status, setStatus] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus('Message prepared. Open your email app to send.');
  };

  return (
    <div className="page">
      <section className="section page-hero">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Contact</p>
            <h2>Get in touch.</h2>
            <p className="lede">Available for freelance builds, full-time roles and product work. Tell me about your project and I will reply.</p>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="wrap">
          <div className="contact-grid">
            <div>
              <p className="t-label">Direct lines</p>
              <div className="contact-list" style={{ marginTop: 'var(--s-5)' }}>
                <a href={`mailto:${profile.email}`}>
                  <span className="ic" aria-hidden="true">✉</span>
                  <span>
                    <small>Email</small>
                    {profile.email}
                  </span>
                </a>
                <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
                  <span className="ic" aria-hidden="true">📞</span>
                  <span>
                    <small>Phone</small>
                    {profile.phone}
                  </span>
                </a>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-4)', padding: 'var(--s-4)', border: '1px solid var(--line)', borderRadius: 'var(--r-md)', background: 'var(--p-surface)' }}>
                  <span className="ic" aria-hidden="true">📍</span>
                  <span>
                    <small>Location</small>
                    {profile.location}
                  </span>
                </div>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <span className="ic" aria-hidden="true">⌘</span>
                  <span>
                    <small>GitHub</small>
                    {profile.github.replace('https://', '')}
                  </span>
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <span className="ic" aria-hidden="true">in</span>
                  <span>
                    <small>LinkedIn</small>
                    Connect on LinkedIn
                  </span>
                </a>
                <a href={profile.medium} target="_blank" rel="noreferrer">
                  <span className="ic" aria-hidden="true">M</span>
                  <span>
                    <small>Medium</small>
                    Read the articles
                  </span>
                </a>
              </div>
            </div>

            <form
              className="form"
              action={`mailto:${profile.email}`}
              method="post"
              encType="text/plain"
              onSubmit={handleSubmit}
            >
              <p className="t-label">Project inquiry</p>
              <div className="form-row">
                <label>
                  <span>Name</span>
                  <input type="text" name="name" autoComplete="name" placeholder="Your name" required />
                </label>
                <label>
                  <span>Email</span>
                  <input type="email" name="email" autoComplete="email" placeholder="you@company.com" required />
                </label>
              </div>
              <label>
                <span>Subject</span>
                <input type="text" name="subject" placeholder="Project inquiry" required />
              </label>
              <label>
                <span>Message</span>
                <textarea name="body" rows="6" placeholder="Tell me about your project" required />
              </label>
              <button className="btn btn--primary" type="submit">Send message</button>
              <p className="form__status" role="status">{status}</p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
