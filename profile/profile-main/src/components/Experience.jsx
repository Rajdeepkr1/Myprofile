import Reveal from './Reveal.jsx';

export default function Experience() {
  return (
    <section id="experience" className="wrap" style={{ marginTop: 12 }}>
      <Reveal className="card">
        <h2>Experience</h2>

        <article>
          <h3>Software Development Engineer — RealtyDoor — 12/2025 – Present</h3>
          <p className="muted">Real Estate Marketplace Platform · React.js, Node.js, Express.js, MongoDB, AWS (EC2, S3), Docker, Redis, REST APIs, JWT</p>
          <ul className="list">
            <li>Architected and developed a full-stack real estate marketplace enabling users to buy, sell, and rent residential and commercial properties.</li>
            <li>Implemented advanced property search with filtering, sorting, pagination, and location-based recommendations.</li>
            <li>Integrated AWS S3 for secure image storage and managed application deployment on AWS EC2 using Docker.</li>
            <li>Built a type-safe, optimized frontend using React.js and Zustand, establishing streamlined deployment patterns via Docker and enterprise CI/CD pipelines.</li>
          </ul>
        </article>

        <article style={{ marginTop: 22 }}>
          <h3>Software Development Engineer — Trustt (formerly Novopay) — 01/2022 – 08/2025</h3>
          <p className="muted">Bengaluru, India · Focus: Legacy Migration, AI Agents, Real-time Data</p>
          <ul className="list">
            <li>Upgraded Angular 6→19+ with standalone components, signals, and zoneless change detection while keeping dependencies compatible.</li>
            <li>Designed RESTful APIs for transaction tracking, email workflows, and user management integrated with partner systems.</li>
            <li>Modeled and optimized MongoDB collections for high-volume retailer transactions across AEPS, CMS, BBPS, and recharge.</li>
            <li>Built a React retail dashboard for real-time sales and customer analytics.</li>
            <li>Implemented face authentication, 2FA, and GPS geofencing to reduce fraud risk.</li>
            <li>Covered unit testing with Jest, Jasmine, and React Testing Library, plus Playwright for end-to-end automation.</li>
            <li>Improved rendering speed and runtime performance by optimizing React server-side caching and reducing bundle size with Webpack.</li>
          </ul>
        </article>
      </Reveal>
    </section>
  );
}
