import { useEffect, useRef } from 'react';

export default function ProjectModal({ project, onClose }) {
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);
  const isOpen = Boolean(project);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => closeBtnRef.current?.focus(), 50);
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      id="projectModal"
      className={`modal${isOpen ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      style={{ marginTop: 12 }}
      ref={modalRef}
      onClick={(e) => { if (e.target === modalRef.current) onClose(); }}
    >
      <div className="modal-card" role="document">
        <button
          id="closeModal"
          ref={closeBtnRef}
          aria-label="Close project"
          style={{ position: 'absolute', right: 14, top: 12, background: 'none', border: 'none', color: 'var(--muted)', fontSize: 22, cursor: 'pointer' }}
          onClick={onClose}
        >
          &times;
        </button>
        <div id="modalContent">
          {project && (
            <>
              <h3>{project.title}</h3>
              <p className="muted">{project.desc}</p>
              <ul>
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="kpis" style={{ marginTop: 12 }}>
                {project.tech.map((t) => (
                  <div className="kpi" key={t}>{t}</div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
