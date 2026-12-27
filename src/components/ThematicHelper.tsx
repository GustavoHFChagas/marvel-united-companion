import { useMemo, useState } from 'react';
import {
  Dices,
  Lock,
  Unlock,
  MapPin,
  Users,
  Skull,
  Search,
  CheckCircle2,
} from 'lucide-react';
import { EXPANSIONS } from '../data/expansions';
import { HEROES } from '../data/heroes';
import { LOCATIONS } from '../data/locations';
import { VILLAINS } from '../data/villains';
import { THEME_LABELS } from '../types/marvel';
import { suggestHeroPool, suggestLocations } from '../utils/thematicEngine';

interface ThematicHelperProps {
  ownedExpansionIds: Set<string>;
}

export function ThematicHelper({ ownedExpansionIds }: ThematicHelperProps) {
  const availableVillains = useMemo(
    () => VILLAINS.filter((v) => ownedExpansionIds.has(v.expansionId)),
    [ownedExpansionIds],
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVillainId, setSelectedVillainId] = useState<string>(
    () => availableVillains[0]?.id ?? VILLAINS[0].id,
  );
  const [lockedLocationIds, setLockedLocationIds] = useState<Set<string>>(
    new Set(),
  );
  const [rollSeed, setRollSeed] = useState(0);
  const [poolSize, setPoolSize] = useState(10);
  const [includeAntiHeroes, setIncludeAntiHeroes] = useState(true);
  const [pickedHeroIds, setPickedHeroIds] = useState<Set<string>>(new Set());

  const expansionMap = useMemo(
    () => new Map(EXPANSIONS.map((e) => [e.id, e.name])),
    [],
  );

  const filteredVillains = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return availableVillains;
    return availableVillains.filter(
      (v) =>
        v.name.toLowerCase().includes(q) ||
        v.themes.some((t) => THEME_LABELS[t].toLowerCase().includes(q)),
    );
  }, [availableVillains, searchQuery]);

  const activeVillain =
    availableVillains.find((v) => v.id === selectedVillainId) ??
    availableVillains[0];

  const locationSuggestions = useMemo(() => {
    if (!activeVillain) return [];
    // rollSeed triggers intentional re-roll of unlocked locations
    void rollSeed;
    return suggestLocations(activeVillain, LOCATIONS, {
      ownedExpansionIds,
      lockedLocationIds,
      count: 6,
      jitter: 14,
    });
  }, [activeVillain, ownedExpansionIds, lockedLocationIds, rollSeed]);

  const heroPool = useMemo(() => {
    if (!activeVillain) return [];
    return suggestHeroPool(activeVillain, HEROES, {
      ownedExpansionIds,
      poolSize,
      includeAntiHeroes,
    });
  }, [activeVillain, ownedExpansionIds, poolSize, includeAntiHeroes]);

  function handleSelectVillain(id: string) {
    setSelectedVillainId(id);
    setLockedLocationIds(new Set());
    setPickedHeroIds(new Set());
    setRollSeed((s) => s + 1);
  }

  function toggleLockLocation(id: string) {
    setLockedLocationIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function togglePickedHero(id: string) {
    setPickedHeroIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  if (!activeVillain) {
    return (
      <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-6 text-center text-amber-200">
        Nenhum vilão disponível nas expansões selecionadas. Ative pelo menos uma
        caixa na aba <strong>Minha Coleção</strong>.
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Sidebar: Villain Picker */}
      <aside className="space-y-4 lg:col-span-4">
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <div className="mb-3 flex items-center gap-2">
            <Skull className="h-5 w-5 text-red-500" />
            <h2 className="font-bold text-white">Escolha o Vilão</h2>
          </div>

          <div className="relative mb-3">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar vilão ou tema..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 pl-9 pr-3 text-sm text-slate-100 placeholder-slate-500 focus:border-red-500 focus:outline-none"
            />
          </div>

          <div className="max-h-[460px] space-y-1.5 overflow-y-auto pr-1">
            {filteredVillains.map((villain) => {
              const isSelected = villain.id === activeVillain.id;
              return (
                <button
                  key={villain.id}
                  type="button"
                  onClick={() => handleSelectVillain(villain.id)}
                  className={`w-full rounded-lg border px-3 py-2 text-left transition ${
                    isSelected
                      ? 'border-red-500 bg-red-950/40 text-white'
                      : 'border-slate-800 bg-slate-950/50 text-slate-300 hover:border-slate-700 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{villain.name}</span>
                    <span className="text-xs text-slate-400">
                      {expansionMap.get(villain.expansionId)}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {villain.themes.map((t) => (
                      <span
                        key={t}
                        className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-medium text-slate-300"
                      >
                        {THEME_LABELS[t]}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main Content: Locations + Hero Pool */}
      <div className="space-y-6 lg:col-span-8">
        {/* Villain Header Banner */}
        <div className="rounded-xl border border-slate-800 bg-gradient-to-r from-red-950/50 via-slate-900 to-slate-900 p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-red-400">
                Setup Temático
              </span>
              <h2 className="mt-0.5 text-2xl font-extrabold text-white">
                {activeVillain.name}
              </h2>
              <p className="text-sm text-slate-400">
                Caixa: {expansionMap.get(activeVillain.expansionId)}
                {activeVillain.comicArcs?.length
                  ? ` • Arcos: ${activeVillain.comicArcs.join(', ')}`
                  : ''}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeVillain.themes.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-300"
                >
                  {THEME_LABELS[t]}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 6 Thematic Locations */}
        <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-amber-400" />
              <div>
                <h3 className="font-bold text-white">
                  6 Locais Temáticos Sugeridos
                </h3>
                <p className="text-xs text-slate-400">
                  Trave os locais que deseja manter e re-role os demais.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setRollSeed((s) => s + 1)}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-3.5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-400"
            >
              <Dices className="h-4 w-4" />
              Re-rolar Locais
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {locationSuggestions.map(({ location, reasons }) => {
              const isLocked = lockedLocationIds.has(location.id);
              return (
                <div
                  key={location.id}
                  className={`flex flex-col justify-between rounded-xl border p-3.5 transition ${
                    isLocked
                      ? 'border-amber-500/60 bg-amber-950/20'
                      : 'border-slate-800 bg-slate-950/60'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-white">
                        {location.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => toggleLockLocation(location.id)}
                        title={isLocked ? 'Destravar local' : 'Travar local'}
                        className={`rounded-md p-1 transition ${
                          isLocked
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'text-slate-500 hover:bg-slate-800 hover:text-slate-300'
                        }`}
                      >
                        {isLocked ? (
                          <Lock className="h-4 w-4" />
                        ) : (
                          <Unlock className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {expansionMap.get(location.expansionId)}
                    </p>
                    {location.effect && (
                      <p className="mt-2 rounded bg-slate-900/90 p-2 text-xs text-slate-300">
                        {location.effect}
                      </p>
                    )}
                  </div>
                  <div className="mt-3 space-y-1 border-t border-slate-800/80 pt-2">
                    {reasons.map((r) => (
                      <p key={r} className="text-[11px] text-emerald-400">
                        • {r}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Thematic Hero Pool */}
        <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-sky-400" />
              <div>
                <h3 className="font-bold text-white">
                  Pool de Heróis Temáticos ({heroPool.length} opções)
                </h3>
                <p className="text-xs text-slate-400">
                  Sugestões baseadas nos arcos e afinidades com{' '}
                  {activeVillain.name}. Clique para marcar seu time da partida (
                  {pickedHeroIds.size} selecionados).
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-1.5 text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={includeAntiHeroes}
                  onChange={(e) => setIncludeAntiHeroes(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-900 accent-sky-500"
                />
                Incluir Anti-Heróis
              </label>

              <select
                value={poolSize}
                onChange={(e) => setPoolSize(Number(e.target.value))}
                className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-200 focus:border-sky-500 focus:outline-none"
              >
                <option value={6}>Pool: 6 heróis</option>
                <option value={8}>Pool: 8 heróis</option>
                <option value={10}>Pool: 10 heróis</option>
                <option value={12}>Pool: 12 heróis</option>
                <option value={16}>Pool: 16 heróis</option>
              </select>
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {heroPool.map(({ hero, reasons }) => {
              const picked = pickedHeroIds.has(hero.id);
              return (
                <button
                  key={hero.id}
                  type="button"
                  onClick={() => togglePickedHero(hero.id)}
                  className={`flex items-start justify-between gap-3 rounded-xl border p-3 text-left transition ${
                    picked
                      ? 'border-sky-500 bg-sky-950/30'
                      : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">
                        {hero.name}
                      </span>
                      {hero.isAntiHero && (
                        <span className="rounded bg-purple-500/20 px-1.5 py-0.5 text-[10px] font-medium text-purple-300">
                          Anti-Herói
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400">
                      {expansionMap.get(hero.expansionId)} •{' '}
                      {hero.affiliations.join(', ')}
                    </p>
                    <p className="mt-1 text-[11px] text-sky-300">
                      {reasons[0]}
                    </p>
                  </div>
                  <CheckCircle2
                    className={`mt-0.5 h-5 w-5 shrink-0 ${
                      picked ? 'text-sky-400' : 'text-slate-700'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
