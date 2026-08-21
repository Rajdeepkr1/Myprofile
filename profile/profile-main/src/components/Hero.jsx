import Reveal from './Reveal.jsx';
import Stat from './Stat.jsx';
import { useTypewriter } from '../hooks/useTypewriter.js';

const WORDS = ['Software Developer', 'Full-Stack Engineer', 'Fintech Specialist'];

export default function Hero() {
  const typed = useTypewriter(WORDS);

  return (
    <section className="wrap" style={{ marginTop: 12 }}>
      <Reveal className="card hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="ring" style={{ width: 280, height: 280, top: '8%', right: '8%', borderWidth: 1, animation: 'spin 28s linear infinite' }}></div>
        <div className="ring" style={{ width: 180, height: 180, top: '28%', right: '3%', borderWidth: 1, animation: 'spin 18s linear reverse infinite' }}></div>
        <div className="ring" style={{ width: 220, height: 220, top: '18%', right: '20%', borderWidth: 1, animation: 'spin 34s linear infinite' }}></div>

        <div className="hero-content">
          <p className="muted" style={{ margin: '0 0 6px' }}>Hello,</p>
          <h2>I'm Rajdeep — <span id="typewriter" style={{ color: 'var(--brand)' }}>{typed}</span></h2>
          <p className="muted" style={{ maxWidth: 680 }}>Full-stack development across Angular, React, Node.js/Express, and MongoDB in high-volume fintech (AEPS, BBPS, CMS, recharge) focused on performance, security, and clean architecture.</p>

          <div className="skills-track" aria-label="Stack">
            <span className="pill">Angular</span><span className="pill">React</span><span className="pill">TypeScript</span>
            <span className="pill">Node.js</span><span className="pill">Express.js</span><span className="pill">MongoDB</span>
            <span className="pill">REST APIs</span>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
            <a className="btn" href="#contact">Got a project?</a>
            <a className="btn ghost" href="/Rajdeep.pdf" target="_blank" rel="noopener">My resume</a>
          </div>

          <div className="stats" aria-label="Highlights" style={{ marginTop: 18 }}>
            <Stat count={20} plus="+" label="Completed Projects" />
            <Stat count={95} suffix="%" label="Client satisfaction" />
            <Stat count={4} plus="+" label="Years of experience" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
