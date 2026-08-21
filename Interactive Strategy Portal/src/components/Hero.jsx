export default function Hero({ total, factionCount, typeCount }) {
  return (
    <div className="hero">
      <svg className="hero-contours" width="100%" height="100%" preserveAspectRatio="none">
        <defs>
          <pattern id="contours" width="120" height="120" patternUnits="userSpaceOnUse">
            <path d="M-10 60 Q 30 10, 70 60 T 150 60" fill="none" stroke="var(--line-strong)" stroke-width="1" />
            <path d="M-10 90 Q 30 40, 70 90 T 150 90" fill="none" stroke="var(--line)" stroke-width="1" />
            <path d="M-10 30 Q 30 -20, 70 30 T 150 30" fill="none" stroke="var(--line)" stroke-width="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#contours)" />
      </svg>
      <div className="hero-glow" />
      <div className="hero-inner">
        <p className="eyebrow">Frontier Command Field Manual</p>
        <h1 className="wordmark">EMBER<em>LINE</em></h1>
        <p className="tagline">
          The scorched border between the Ironclad Vanguard and the Ashfall Raiders never sits still.
          This dossier tracks every unit worth fielding along it &mdash; search the roster, filter by role
          and rarity, build a squad within supply, and compare units head to head.
        </p>
        <div className="hero-meta">
          <div className="hero-stat"><span className="num">{total}</span><span className="lbl">Units Catalogued</span></div>
          <div className="hero-stat"><span className="num">{factionCount}</span><span className="lbl">Factions</span></div>
          <div className="hero-stat"><span className="num">{typeCount}</span><span className="lbl">Combat Roles</span></div>
        </div>
      </div>
    </div>
  );
}
