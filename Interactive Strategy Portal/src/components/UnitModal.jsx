import { useEffect } from "react";
import { RARITY_COLOR, ICON_PATHS, STAT_LABELS } from "../data/troops";
import StatBar from "./StatBar";

export default function UnitModal({ troop, onClose, onPrev, onNext, isFavorite, isCompared, isSquadded, onToggleFavorite, onToggleCompare, onToggleSquad }) {
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    }
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  if (!troop) return null;
  const rc = RARITY_COLOR[troop.rarity];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel"
        style={{ "--rarity-color": rc }}
        role="dialog"
        aria-modal="true"
        aria-label={troop.name}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
        </button>

        <button type="button" className="modal-nav modal-nav-prev" aria-label="Previous unit" onClick={onPrev}>
          <svg viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
        <button type="button" className="modal-nav modal-nav-next" aria-label="Next unit" onClick={onNext}>
          <svg viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
        </button>

        <div className="modal-stripe" />
        <div className="modal-body">
          <div className="card-head">
            <div className="type-icon type-icon-lg">
              <svg viewBox="0 0 24 24" stroke-width="1.6" strokeLinecap="round" strokeLinejoin="round"
                dangerouslySetInnerHTML={{ __html: ICON_PATHS[troop.type] }} />
            </div>
            <div className="card-title">
              <h2>{troop.name}</h2>
              <div className="card-sub">{troop.faction} &middot; {troop.type}</div>
            </div>
            <span className="rarity-badge">{troop.rarity}</span>
          </div>

          <p className="blurb blurb-lg">&ldquo;{troop.blurb}&rdquo;</p>

          <div className="stats stats-lg">
            <StatBar statKey="atk" label={STAT_LABELS.atk} value={troop.atk} color="var(--accent)" active />
            <StatBar statKey="def" label={STAT_LABELS.def} value={troop.def} color="var(--steel)" active />
            <StatBar statKey="hp" label={STAT_LABELS.hp} value={troop.hp} color="var(--r-epic)" active />
            <StatBar statKey="spd" label={STAT_LABELS.spd} value={troop.spd} color={rc} active />
          </div>

          <div className="modal-foot">
            <span className="cost cost-lg">
              <svg viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v10M9 9.5h4.5a1.5 1.5 0 010 3H10a1.5 1.5 0 000 3h5" />
              </svg>
              {troop.cost} supply
            </span>
            <div className="card-actions">
              <button type="button" className={"chip-btn" + (isFavorite ? " is-active" : "")} aria-pressed={isFavorite} onClick={() => onToggleFavorite(troop.name)}>
                {isFavorite ? "★ Favorited" : "☆ Favorite"}
              </button>
              <button type="button" className={"chip-btn" + (isCompared ? " is-active" : "")} aria-pressed={isCompared} onClick={() => onToggleCompare(troop.name)}>
                Compare
              </button>
              <button type="button" className={"chip-btn chip-btn-accent" + (isSquadded ? " is-active" : "")} aria-pressed={isSquadded} onClick={() => onToggleSquad(troop.name)}>
                {isSquadded ? "In Squad" : "+ Squad"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
