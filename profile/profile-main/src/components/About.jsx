import Reveal from './Reveal.jsx';

const SERVICES = [
  {
    title: 'Website Development',
    desc: 'Responsive, accessible web apps with modern component architectures and clean APIs.',
    icon: <path d="M3 5h18v12H3z" stroke="currentColor" />,
    icon2: <path d="M8 19h8" stroke="currentColor" />
  },
  {
    title: 'App Development',
    desc: 'SPA frontends with Angular/React, optimized for performance and reliability.',
    icon: <path d="M7 2h10v20H7z" stroke="currentColor" />
  },
  {
    title: 'Backend & Hosting',
    desc: 'Node.js/Express APIs and MongoDB design with CI/CD ready deployment pipelines.',
    icon: <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" />
  }
];

export default function About() {
  return (
    <section id="about" className="wrap" style={{ marginTop: 12 }}>
      <div className="grid two">
        <Reveal className="card">
          <h2>Services</h2>
          <ul className="list" style={{ listStyle: 'none', padding: 0, margin: '10px 0 0' }}>
            {SERVICES.map((s) => (
              <li key={s.title} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  {s.icon}
                  {s.icon2}
                </svg>
                <div>
                  <strong>{s.title}</strong>
                  <p className="muted" style={{ margin: '4px 0 0' }}>{s.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="card">
          <h2>About me</h2>
          <p>Full-Stack Web Engineer with 4 years of experience modernizing high-traffic enterprise web ecosystems and supporting large-scale production environments. Expert in React.js, Angular, and Node.js, with a strong foundation in microfrontend architectures, CI/CD pipelines, and formal release management.</p>
          <ul className="list">
            <li>Angular modernization from v6 to 19+ with standalone components, signals, and zoneless change detection.</li>
            <li>Node.js/Express APIs and MongoDB schemas for AEPS, BBPS, CMS, and recharge modules, plus a full-stack real estate marketplace at RealtyDoor.</li>
            <li>Unit and E2E testing with Jest, Jasmine, React Testing Library, and Playwright; code reviews and mentorship in enterprise Agile teams.</li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
