import Reveal from './Reveal.jsx';

export default function ProjectCard({ project, index = 0, onOpen }) {
  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen();
    }
  }

  return (
    <Reveal
      as="article"
      className="card"
      delay={index * 90}
      role="button"
      tabIndex={0}
      aria-pressed="false"
      aria-label={`Open project ${project.title}`}
      onClick={onOpen}
      onKeyDown={handleKeyDown}
    >
      <h3>{project.title}</h3>
      <p className="muted">{project.desc}</p>
      <ul className="list">
        {project.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <div className="kpis">
        {project.tech.map((t) => (
          <div className="kpi" key={t}>{t}</div>
        ))}
      </div>
    </Reveal>
  );
}
