import { useEffect, useMemo, useRef, useState } from "react";
import { TROOPS, TYPES, RARITIES, FACTIONS } from "./data/troops";
import { useLocalStorage } from "./hooks/useLocalStorage";
import Hero from "./components/Hero";
import FilterBar from "./components/FilterBar";
import Card from "./components/Card";
import UnitModal from "./components/UnitModal";
import CompareDrawer from "./components/CompareDrawer";
import SquadDrawer from "./components/SquadDrawer";
import Toast from "./components/Toast";

const COMPARE_LIMIT = 3;

export default function App() {
  const [search, setSearch] = useState("");
  const [activeTypes, setActiveTypes] = useState(() => new Set());
  const [activeRarities, setActiveRarities] = useState(() => new Set());
  const [activeFactions, setActiveFactions] = useState(() => new Set());
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [sort, setSort] = useState("name");
  const [dir, setDir] = useState("asc");
  const [view, setView] = useLocalStorage("emberline-view", "grid");
  const [theme, setTheme] = useLocalStorage("emberline-theme", null);

  const [favoriteNames, setFavoriteNames] = useLocalStorage("emberline-favorites", []);
  const [compareNames, setCompareNames] = useLocalStorage("emberline-compare", []);
  const [squadNames, setSquadNames] = useLocalStorage("emberline-squad", []);

  const [detailName, setDetailName] = useState(null);
  const [compareOpen, setCompareOpen] = useState(false);
  const [squadOpen, setSquadOpen] = useState(false);
  const [toast, setToast] = useState("");

  const searchRef = useRef(null);
  const toastTimer = useRef(null);

  const favorites = useMemo(() => new Set(favoriteNames), [favoriteNames]);
  const compareSet = useMemo(() => new Set(compareNames), [compareNames]);
  const squadSet = useMemo(() => new Set(squadNames), [squadNames]);

  useEffect(() => {
    if (theme) document.documentElement.setAttribute("data-theme", theme);
    else document.documentElement.removeAttribute("data-theme");
  }, [theme]);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "/" && document.activeElement !== searchRef.current) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  function showToast(message) {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2400);
  }
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  function toggleFromSet(list, setList, value, onFull) {
    if (list.includes(value)) {
      setList(list.filter((v) => v !== value));
    } else {
      if (onFull && list.length >= onFull.limit) {
        showToast(onFull.message);
        return;
      }
      setList([...list, value]);
    }
  }

  const toggleType = (v) => setActiveTypes((prev) => toggleSet(prev, v));
  const toggleRarity = (v) => setActiveRarities((prev) => toggleSet(prev, v));
  const toggleFaction = (v) => setActiveFactions((prev) => toggleSet(prev, v));
  function toggleSet(set, v) {
    const next = new Set(set);
    if (next.has(v)) next.delete(v);
    else next.add(v);
    return next;
  }

  const toggleFavorite = (name) => toggleFromSet(favoriteNames, setFavoriteNames, name);
  const toggleSquad = (name) => toggleFromSet(squadNames, setSquadNames, name);
  const toggleCompare = (name) =>
    toggleFromSet(compareNames, setCompareNames, name, {
      limit: COMPARE_LIMIT,
      message: `Compare is limited to ${COMPARE_LIMIT} units — remove one first.`,
    });

  const hasActiveFilters =
    !!search || activeTypes.size > 0 || activeRarities.size > 0 || activeFactions.size > 0 || favoritesOnly;

  function resetFilters() {
    setSearch("");
    setActiveTypes(new Set());
    setActiveRarities(new Set());
    setActiveFactions(new Set());
    setFavoritesOnly(false);
  }

  const results = useMemo(() => {
    const query = search.trim().toLowerCase();
    let list = TROOPS.filter((t) => {
      if (activeTypes.size && !activeTypes.has(t.type)) return false;
      if (activeRarities.size && !activeRarities.has(t.rarity)) return false;
      if (activeFactions.size && !activeFactions.has(t.faction)) return false;
      if (favoritesOnly && !favorites.has(t.name)) return false;
      if (query) {
        const hay = `${t.name} ${t.faction} ${t.type} ${t.blurb}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      let av = a[sort];
      let bv = b[sort];
      if (typeof av === "string") {
        av = av.toLowerCase();
        bv = bv.toLowerCase();
      }
      const cmp = av < bv ? -1 : av > bv ? 1 : 0;
      return dir === "asc" ? cmp : -cmp;
    });

    return list;
  }, [search, activeTypes, activeRarities, activeFactions, favoritesOnly, favorites, sort, dir]);

  const detailIndex = detailName ? results.findIndex((t) => t.name === detailName) : -1;
  const detailTroop = detailIndex >= 0 ? results[detailIndex] : null;

  function openDetail(troop) {
    setDetailName(troop.name);
  }
  function closeDetail() {
    setDetailName(null);
  }
  function stepDetail(delta) {
    if (!results.length) return;
    const nextIndex = (detailIndex + delta + results.length) % results.length;
    setDetailName(results[nextIndex].name);
  }

  const compareTroops = useMemo(
    () => TROOPS.filter((t) => compareSet.has(t.name)),
    [compareSet]
  );
  const squadTroops = useMemo(
    () => TROOPS.filter((t) => squadSet.has(t.name)),
    [squadSet]
  );

  return (
    <>
      <Hero total={TROOPS.length} factionCount={FACTIONS.length} typeCount={TYPES.length} />

      <FilterBar
        searchRef={searchRef}
        search={search}
        onSearchChange={setSearch}
        types={TYPES}
        activeTypes={activeTypes}
        onToggleType={toggleType}
        rarities={RARITIES}
        activeRarities={activeRarities}
        onToggleRarity={toggleRarity}
        factions={FACTIONS}
        activeFactions={activeFactions}
        onToggleFaction={toggleFaction}
        favoritesOnly={favoritesOnly}
        onToggleFavoritesOnly={() => setFavoritesOnly((v) => !v)}
        sort={sort}
        onSortChange={setSort}
        dir={dir}
        onDirToggle={() => setDir((d) => (d === "asc" ? "desc" : "asc"))}
        view={view}
        onViewChange={setView}
        theme={theme === "light" ? "light" : "dark"}
        onThemeToggle={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
        resultCount={results.length}
        totalCount={TROOPS.length}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
      />

      <main>
        {results.length ? (
          <div className={view === "list" ? "grid grid-list" : "grid"}>
            {results.map((troop) => (
              <Card
                key={troop.name}
                troop={troop}
                view={view}
                isFavorite={favorites.has(troop.name)}
                isCompared={compareSet.has(troop.name)}
                isSquadded={squadSet.has(troop.name)}
                onOpen={openDetail}
                onToggleFavorite={toggleFavorite}
                onToggleCompare={toggleCompare}
                onToggleSquad={toggleSquad}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">No units match that search. Try clearing a filter.</div>
        )}
      </main>

      <footer>
        Emberline is a fictional strategy campaign built for this demo &mdash; every unit, faction, and stat
        block is invented for the purpose of this interface.
      </footer>

      {detailTroop && (
        <UnitModal
          troop={detailTroop}
          onClose={closeDetail}
          onPrev={() => stepDetail(-1)}
          onNext={() => stepDetail(1)}
          isFavorite={favorites.has(detailTroop.name)}
          isCompared={compareSet.has(detailTroop.name)}
          isSquadded={squadSet.has(detailTroop.name)}
          onToggleFavorite={toggleFavorite}
          onToggleCompare={toggleCompare}
          onToggleSquad={toggleSquad}
        />
      )}

      <CompareDrawer
        troops={compareTroops}
        open={compareOpen}
        onOpenChange={setCompareOpen}
        onRemove={toggleCompare}
        onClear={() => { setCompareNames([]); setCompareOpen(false); }}
      />

      <SquadDrawer
        troops={squadTroops}
        open={squadOpen}
        onOpenChange={setSquadOpen}
        onRemove={toggleSquad}
        onClear={() => setSquadNames([])}
      />

      <Toast message={toast} />
    </>
  );
}
