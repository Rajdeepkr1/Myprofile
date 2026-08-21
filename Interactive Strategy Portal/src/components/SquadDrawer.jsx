import { SQUAD_SUPPLY_CAP } from "../data/troops";

export default function SquadDrawer({ troops, open, onOpenChange, onRemove, onClear }) {
  if (!troops.length) return null;

  const totalCost = troops.reduce((sum, t) => sum + t.cost, 0);
  const totalPower = troops.reduce((sum, t) => sum + t.atk + t.def + t.spd + t.hp / 10, 0);
  const pct = Math.min(100, Math.round((totalCost / SQUAD_SUPPLY_CAP) * 100));
  const overBudget = totalCost > SQUAD_SUPPLY_CAP;

  return (
    <div className={"squad-tray" + (open ? " is-open" : "")}>
      <button type="button" className="squad-tray-toggle" onClick={() => onOpenChange(!open)}>
        <span>Squad &middot; {troops.length} unit{troops.length === 1 ? "" : "s"}</span>
        <span className={"squad-supply" + (overBudget ? " is-over" : "")}>
          {totalCost} / {SQUAD_SUPPLY_CAP} supply
        </span>
        <svg className="squad-tray-chevron" viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15" /></svg>
      </button>

      {open && (
        <div className="squad-tray-body">
          <div className="squad-supply-track">
            <div className={"squad-supply-fill" + (overBudget ? " is-over" : "")} style={{ width: `${pct}%` }} />
          </div>
          <div className="squad-stats">
            <span>Total power <strong>{Math.round(totalPower)}</strong></span>
            {overBudget && <span className="squad-warn">Over supply cap by {totalCost - SQUAD_SUPPLY_CAP}</span>}
          </div>
          <div className="squad-list">
            {troops.map((t) => (
              <span key={t.name} className="squad-chip">
                {t.name}
                <button type="button" aria-label={`Remove ${t.name} from squad`} onClick={() => onRemove(t.name)}>
                  <svg viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                </button>
              </span>
            ))}
          </div>
          <button type="button" className="chip-btn" onClick={onClear}>Clear squad</button>
        </div>
      )}
    </div>
  );
}
