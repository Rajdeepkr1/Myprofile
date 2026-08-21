import { useState } from 'react';
import { projects } from '../data/projects.js';
import ProjectCard from './ProjectCard.jsx';
import ProjectModal from './ProjectModal.jsx';
import Reveal from './Reveal.jsx';

export default function Projects() {
  const [openIndex, setOpenIndex] = useState(null);
  const activeProject = openIndex !== null ? projects[openIndex] : null;

  return (
    <>
      <section id="projects" className="wrap" style={{ marginTop: 12 }}>
        <Reveal as="h2">Projects</Reveal>
        <div id="projectsGrid" className="projects-grid" aria-live="polite">
          {projects.map((project, idx) => (
            <ProjectCard key={project.title} project={project} index={idx} onOpen={() => setOpenIndex(idx)} />
          ))}
        </div>
      </section>

      <ProjectModal project={activeProject} onClose={() => setOpenIndex(null)} />
    </>
  );
}
