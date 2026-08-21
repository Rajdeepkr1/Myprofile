import { RARITY_COLOR } from "../data/troops";

function Chip({ label, active, colorSwatch, onClick }) {
  return (
    <button
      type="button"
      className="chip"
      aria-pressed={active}
      style={colorSwatch ? { color: colorSwatch } : undefined}
      onClick={onClick}
    >
      {colorSwatch && <span className="swatch" />}
      {label}
    </button>
  );
}

export default function FilterBar({
  searchRef, search, onSearchChange,
  types, activeTypes, onToggleType,
  rarities, activeRarities, onToggleRarity,
  factions, activeFactions, onToggleFaction,
  favoritesOnly, onToggleFavoritesOnly,
  sort, onSortChange, dir, onDirToggle,
  view, onViewChange,
  theme, onThemeToggle,
  resultCount, totalCount,
  hasActiveFilters, onResetFilters,
}) {
  return (
    <div className="filterbar">
      <div className="filterbar-inner">
        <div className="search-field">
          <svg viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
          <input
            ref={searchRef}
            id="searchInput"
            type="text"
            placeholder="Search unit, faction, or trait… ( / )"
            autoComplete="off"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {search && (
            <button type="button" className="search-clear" aria-label="Clear search" onClick={() => onSearchChange("")}>
              <svg viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>
          )}
        </div>

        <div className="chip-group" role="group" aria-label="Filter by role">
          {types.map((t) => (
            <Chip key={t} label={t} active={activeTypes.has(t)} onClick={() => onToggleType(t)} />
          ))}
        </div>

        <div className="chip-group" role="group" aria-label="Filter by rarity">
          {rarities.map((r) => (
            <Chip key={r} label={r} active={activeRarities.has(r)} colorSwatch={RARITY_COLOR[r]} onClick={() => onToggleRarity(r)} />
          ))}
        </div>

        <div className="chip-group" role="group" aria-label="Filter by faction">
          {factions.map((f) => (
            <Chip key={f} label={f} active={activeFactions.has(f)} onClick={() => onToggleFaction(f)} />
          ))}
        </div>

        <button type="button" className={"chip favorite-chip" + (favoritesOnly ? " is-active" : "")} aria-pressed={favoritesOnly} onClick={onToggleFavoritesOnly}>
          ★ Favorites
        </button>

        {hasActiveFilters && (
          <button type="button" className="chip reset-chip" onClick={onResetFilters}>
            Clear filters
          </button>
        )}

        <div className="sort-field">
          <label htmlFor="sortSelect">Sort</label>
          <select id="sortSelect" value={sort} onChange={(e) => onSortChange(e.target.value)}>
            <option value="name">Name</option>
            <option value="atk">Attack</option>
            <option value="def">Defense</option>
            <option value="hp">Vitality</option>
            <option value="spd">Speed</option>
            <option value="cost">Cost</option>
          </select>
          <button className="sort-dir" data-dir={dir} aria-label="Toggle sort direction" onClick={onDirToggle}>
            <svg viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" /></svg>
          </button>

          <div className="view-toggle" role="group" aria-label="View mode">
            <button type="button" className={view === "grid" ? "is-active" : ""} aria-pressed={view === "grid"} aria-label="Grid view" onClick={() => onViewChange("grid")}>
              <svg viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>
            </button>
            <button type="button" className={view === "list" ? "is-active" : ""} aria-pressed={view === "list"} aria-label="List view" onClick={() => onViewChange("list")}>
              <svg viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="6" x2="20" y2="6" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="18" x2="20" y2="18" /></svg>
            </button>
          </div>

          <button type="button" className="theme-toggle" aria-label="Toggle theme" onClick={onThemeToggle}>
            {theme === "light" ? (
              <svg viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" stroke-width="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" /></svg>
            )}
          </button>
        </div>
      </div>
      <p className="result-row">Showing {resultCount} of {totalCount} units</p>
    </div>
  );
}
