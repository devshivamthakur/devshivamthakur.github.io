import { Link } from 'react-router-dom';

function linkButtons(links) {
  const out = [];
  if (links.live) out.push({ href: links.live, label: 'Live app' });
  if (links.demo) out.push({ href: links.demo, label: 'Watch demo' });
  if (links.appStore) out.push({ href: links.appStore, label: 'Install app' });
  if (links.playStore) out.push({ href: links.playStore, label: 'Play Store' });
  if (links.github) out.push({ href: links.github, label: 'Source code' });
  return out;
}

export default function ProjectCard({ project, to, showGitHub = true, showSkills = false }) {
  let buttons = linkButtons(project.links);
  if (!showGitHub) buttons = buttons.filter((b) => b.label !== 'Source code');

  return (
    <article className="card proj">
      <div className="proj__top">
        <span className="proj__icon" aria-hidden="true">{project.icon}</span>
        {(project.badge || project.status) && <span className="proj__badge">{project.badge || project.status}</span>}
      </div>
      <div className="proj__visual" aria-hidden="true" style={{ '--proj-g': project.gradient }}>
        <span className="proj__vbar" /><span className="proj__vbar proj__vbar--2" /><span className="proj__vbar proj__vbar--3" />
        <span className="proj__vchip">{project.status || project.year}</span>
      </div>
      {to ? <h3><Link to={to} className="card-link">{project.name}</Link></h3> : <h3>{project.name}</h3>}
      <span className="proj__tag">{project.tagline}</span>
      <p className="proj__desc">{project.description}</p>
      {showSkills && project.stack && (
        <ul className="stack">
          {project.stack.slice(0, 5).map((s) => <li key={s}>{s}</li>)}
          {project.stack.length > 5 && <li>+{project.stack.length - 5}</li>}
        </ul>
      )}
      <div className="proj__links">
        {to && <Link to={to} className="card-link">See details →</Link>}
        {buttons.slice(0, 2).map((b) => (
          <a key={b.label} href={b.href} target="_blank" rel="noreferrer">{b.label}</a>
        ))}
      </div>
    </article>
  );
}
