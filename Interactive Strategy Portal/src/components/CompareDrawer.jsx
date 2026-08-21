import { RARITY_COLOR, STAT_LABELS } from "../data/troops";
import StatBar from "./StatBar";

const STAT_KEYS = ["atk", "def", "hp", "spd"];
const STAT_COLORS = { atk: "var(--accent)", def: "var(--steel)", hp: "var(--r-epic)", spd: "var(--ink-dim)" };

export default function CompareDrawer({ troops, open, onOpenChange, onRemove, onClear }) {
  if (!troops.length) return null;

  const bestByStat = {};
  STAT_KEYS.forEach((key) => {
    bestByStat[key] = Math.max(...troops.map((t) => t[key]));
  });

  return (
    <>
      <button type="button" className="tray-fab" onClick={() => onOpenChange(true)}>
        Compare
        <span className="tray-fab-count">{troops.length}</span>
      </button>

      {open && (
        <div className="modal-backdrop" onClick={() => onOpenChange(false)}>
          <div className="modal-panel compare-panel" role="dialog" aria-modal="true" aria-label="Compare units" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" aria-label="Close" onClick={() => onOpenChange(false)}>
              <svg viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>
            <div className="modal-body">
              <h2 className="compare-title">Compare Units</h2>
              <div className="compare-grid" style={{ "--compare-cols": troops.length }}>
                {troops.map((t) => (
                  <div key={t.name} className="compare-col" style={{ "--rarity-color": RARITY_COLOR[t.rarity] }}>
                    <div className="compare-col-stripe" />
                    <button type="button" className="icon-btn compare-remove" aria-label={`Remove ${t.name}`} onClick={() => onRemove(t.name)}>
                      <svg viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                    </button>
                    <h3>{t.name}</h3>
                    <div className="card-sub">{t.faction} &middot; {t.type}</div>
                    <span className="rarity-badge">{t.rarity}</span>
                    <div className="stats" style={{ marginTop: "1rem" }}>
                      {STAT_KEYS.map((key) => (
                        <StatBar
                          key={key}
                          statKey={key}
                          label={STAT_LABELS[key]}
                          value={t[key]}
                          color={STAT_COLORS[key]}
                          active
                          best={t[key] === bestByStat[key]}
                        />
                      ))}
                    </div>
                    <div className="cost" style={{ marginTop: ".9rem" }}>
                      <svg viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v10M9 9.5h4.5a1.5 1.5 0 010 3H10a1.5 1.5 0 000 3h5" />
                      </svg>
                      {t.cost} supply
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" className="chip-btn" style={{ marginTop: "1.4rem" }} onClick={onClear}>
                Clear comparison
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
