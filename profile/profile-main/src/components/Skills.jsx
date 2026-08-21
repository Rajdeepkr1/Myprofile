import Reveal from './Reveal.jsx';
import Stat from './Stat.jsx';

export default function Skills() {
  return (
    <section id="skills" className="wrap" style={{ marginTop: 12 }}>
      <Reveal className="card">
        <h2>Skills</h2>

        <div className="skills-track" aria-label="Languages">
          <span className="pill">JavaScript (ES6+)</span><span className="pill">TypeScript</span>
          <span className="pill">Node.js</span><span className="pill">Java</span>
          <span className="pill">HTML5</span><span className="pill">CSS3</span>
        </div>
        <div className="skills-track" aria-label="Frontend skills">
          <span className="pill">Angular</span><span className="pill">React.js</span><span className="pill">Next.js</span>
          <span className="pill">Redux</span><span className="pill">Zustand</span><span className="pill">RxJS</span>
          <span className="pill">NgRx</span><span className="pill">TanStack Query</span>
          <span className="pill">Tailwind CSS</span><span className="pill">Material UI</span>
        </div>
        <div className="skills-track" aria-label="Backend and cloud skills">
          <span className="pill">REST APIs</span><span className="pill">GraphQL</span><span className="pill">WebSockets</span>
          <span className="pill">MongoDB</span><span className="pill">PostgreSQL</span><span className="pill">MySQL</span>
          <span className="pill">AWS</span><span className="pill">Docker</span>
        </div>
        <div className="skills-track" aria-label="Testing and QA skills">
          <span className="pill">Jest</span><span className="pill">Jasmine</span>
          <span className="pill">React Testing Library</span><span className="pill">Playwright</span>
          <span className="pill">Unit Testing</span><span className="pill">Postman</span>
        </div>
        <div className="skills-track" aria-label="Tools and DevOps">
          <span className="pill">Git</span><span className="pill">Webpack</span><span className="pill">VS Code</span>
          <span className="pill">Jira</span><span className="pill">CI/CD Pipelines</span><span className="pill">Linux</span>
        </div>
        <div className="skills-track" aria-label="Architecture">
          <span className="pill">System Design</span><span className="pill">Microfrontend Architecture</span>
          <span className="pill">SDLC</span><span className="pill">Code Review</span><span className="pill">Performance Optimization</span>
        </div>

        <div className="stats" aria-label="Highlights" style={{ marginTop: 14 }}>
          <Stat count={20} plus="+" label="Completed Projects" />
          <Stat count={95} suffix="%" label="Client Satisfaction" />
          <Stat count={4} plus="+" label="Years of Experience" />
        </div>
      </Reveal>
    </section>
  );
}
