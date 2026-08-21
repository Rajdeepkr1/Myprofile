import { STAT_MAX } from "../data/troops";

export default function StatBar({ statKey, label, value, color, active, best }) {
  const max = STAT_MAX[statKey];
  const pct = Math.max(4, Math.min(100, Math.round((value / max) * 100)));

  return (
    <div className={"stat-row" + (best ? " is-best" : "")}>
      <span className="stat-label">{label}</span>
      <span className="stat-track">
        <span
          className="stat-fill"
          style={{
            "--bar-color": color,
            "--target-width": active ? `${pct}%` : "0%",
          }}
        />
      </span>
      <span className="stat-val">{value}</span>
    </div>
  );
}
