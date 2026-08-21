import { RARITY_COLOR, ICON_PATHS, STAT_LABELS } from "../data/troops";
import { useInView } from "../hooks/useInView";
import StatBar from "./StatBar";

const VIEW_OPTS = { threshold: 0.2 };

export default function Card({ troop, view, isFavorite, isCompared, isSquadded, onOpen, onToggleFavorite, onToggleCompare, onToggleSquad }) {
  const [ref, inView] = useInView(VIEW_OPTS);
  const rc = RARITY_COLOR[troop.rarity];

  return (
    <article
      ref={ref}
      className={"card" + (inView ? " in-view" : "") + (view === "list" ? " card-list" : "")}
      style={{ "--rarity-color": rc }}
    >
      <div className="card-stripe" />
      <button
        type="button"
        className={"icon-btn favorite-btn" + (isFavorite ? " is-active" : "")}
        aria-pressed={isFavorite}
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        onClick={(e) => { e.stopPropagation(); onToggleFavorite(troop.name); }}
      >
        <svg viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 17.3l-6.16 3.6 1.64-6.99-5.43-4.7 7.15-.6L12 2l2.8 6.61 7.15.6-5.43 4.7 1.64 6.99z" />
        </svg>
      </button>

      <div className="card-body" onClick={() => onOpen(troop)} role="button" tabIndex={0}
        onKeyDown={(e) => { if (e.key === "Enter") onOpen(troop); }}>
        <div className="card-head">
          <div className="type-icon">
            <svg viewBox="0 0 24 24" stroke-width="1.8" strokeLinecap="round" strokeLinejoin="round"
              dangerouslySetInnerHTML={{ __html: ICON_PATHS[troop.type] }} />
          </div>
          <div className="card-title">
            <h3>{troop.name}</h3>
            <div className="card-sub">{troop.faction} &middot; {troop.type}</div>
          </div>
          <span className="rarity-badge">{troop.rarity}</span>
        </div>

        <div className="stats">
          <StatBar statKey="atk" label={STAT_LABELS.atk} value={troop.atk} color="var(--accent)" active={inView} />
          <StatBar statKey="def" label={STAT_LABELS.def} value={troop.def} color="var(--steel)" active={inView} />
          <StatBar statKey="hp" label={STAT_LABELS.hp} value={troop.hp} color="var(--r-epic)" active={inView} />
          <StatBar statKey="spd" label={STAT_LABELS.spd} value={troop.spd} color={rc} active={inView} />
        </div>

        <p className="blurb">&ldquo;{troop.blurb}&rdquo;</p>
      </div>

      <div className="card-foot">
        <span className="cost">
          <svg viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v10M9 9.5h4.5a1.5 1.5 0 010 3H10a1.5 1.5 0 000 3h5" />
          </svg>
          {troop.cost} supply
        </span>
        <div className="card-actions">
          <button
            type="button"
            className={"chip-btn" + (isCompared ? " is-active" : "")}
            aria-pressed={isCompared}
            onClick={(e) => { e.stopPropagation(); onToggleCompare(troop.name); }}
          >
            Compare
          </button>
          <button
            type="button"
            className={"chip-btn chip-btn-accent" + (isSquadded ? " is-active" : "")}
            aria-pressed={isSquadded}
            onClick={(e) => { e.stopPropagation(); onToggleSquad(troop.name); }}
          >
            {isSquadded ? "In Squad" : "+ Squad"}
          </button>
        </div>
      </div>
    </article>
  );
}
