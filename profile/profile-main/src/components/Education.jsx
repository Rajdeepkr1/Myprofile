import Reveal from './Reveal.jsx';

const CERTIFICATIONS = [
  {
    title: 'Full-Stack Web Development Bootcamp',
    org: 'Newton School — Aug 2020 – Apr 2021',
    desc: 'Intensive 6-month program covering DSA, React.js, Node.js, Express.js, and MongoDB.'
  },
  {
    title: 'Namaste React — Complete Course',
    org: 'Akshay Saini, NamasteDev.com — 2023',
    desc: 'Deep-dive React course covering hooks, performance, and production patterns.'
  },
  {
    title: 'Technical Leadership',
    org: 'Trustt',
    desc: 'Conducted code reviews and mentorship, demonstrating technical leadership in enterprise environments.'
  }
];

export default function Education() {
  return (
    <section id="education" className="wrap" style={{ marginTop: 12 }}>
      <div className="grid two">
        <Reveal className="card">
          <h2>Education</h2>
          <article>
            <h3>Bachelor of Engineering — Information Technology</h3>
            <p className="muted">UIT, Burdwan, West Bengal · 2016 – 2020 · 70.8%</p>
          </article>
        </Reveal>

        <Reveal className="card">
          <h2>Certifications & Achievements</h2>
          <ul className="list" style={{ listStyle: 'none', padding: 0, margin: '10px 0 0' }}>
            {CERTIFICATIONS.map((c) => (
              <li key={c.title}>
                <strong>{c.title}</strong>
                <p className="muted" style={{ margin: '4px 0 0' }}>{c.org}</p>
                <p style={{ margin: '4px 0 0' }}>{c.desc}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
