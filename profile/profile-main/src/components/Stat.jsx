import { useEffect, useRef, useState } from 'react';

export default function Stat({ count, suffix = '', plus = '', label }) {
  const elRef = useRef(null);
  const [display, setDisplay] = useState('0' + suffix);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    function run() {
      let startTime = null;
      const duration = 1200;
      function step(ts) {
        if (!startTime) startTime = ts;
        const progress = Math.min((ts - startTime) / duration, 1);
        const value = Math.floor(progress * count);
        setDisplay(value + suffix + (progress === 1 ? plus : ''));
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) {
      run();
      return;
    }
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run();
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [count, suffix, plus]);

  return (
    <div className="stat">
      <div className="num" ref={elRef}>{display}</div>
      <div className="lab">{label}</div>
    </div>
  );
}
