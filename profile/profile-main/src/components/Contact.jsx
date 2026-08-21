import Reveal from './Reveal.jsx';

export default function Contact() {
  return (
    <section id="contact" className="wrap" style={{ marginTop: 12 }}>
      <Reveal className="card">
        <h2>Contact</h2>
        <p className="muted">Open to Software Developer and Full-stack roles with a focus on Angular, performance, and secure fintech systems.</p>
        <ul className="list" style={{ marginTop: 8 }}>
          <li>Email : <a href="mailto:rajdeepkumar1234@gmail.com">rajdeepkumar1234@gmail.com</a></li>
          <li>Phone : 8709460267</li>
          <li>GitHub : <a href="https://github.com/Rajdeepkr1" target="_blank" rel="noopener">Github.com/Rajdeepkr1</a></li>
          <li>LinkedIn : <a href="https://linkedin.com/in/raj-deep-9aa99a149" target="_blank" rel="noopener">Linkedin.com/in/raj-deep-9aa99a149</a></li>
        </ul>
      </Reveal>
    </section>
  );
}
