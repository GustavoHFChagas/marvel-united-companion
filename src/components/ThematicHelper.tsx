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
  Shuffle,
  Wrench,
  ShieldAlert,
  PawPrint,
} from 'lucide-react';
import { EXPANSIONS } from '../data/expansions';
import { HEROES } from '../data/heroes';
import { LOCATIONS } from '../data/locations';
import { VILLAINS } from '../data/villains';
import { EQUIPMENT_CARDS } from '../data/equipment';
import { TEAM_DECKS } from '../data/teams';
import { PET_COMPANIONS, SYMBIOTE_COMPANIONS } from '../data/companions';
import { CHALLENGES, REFERENCE_CARDS } from '../data/gauntletsAndChallenges';
import {
  BUILD_BADGE_META,
  getHeroBggStat,
  getVillainBggStat,
} from '../data/bggStats';
import { THEME_LABELS, ThemeTag } from '../types/marvel';
import { getCharacterImage } from '../utils/imageHelper';
import { ActionText, THEME_ICONS } from './ActionText';
import {
  findCompatibleTeamDecks,
  findEquipmentForHeroes,
  pickRandomVillain,
  suggestBalancedTeam,
  suggestCompanions,
  suggestHeroPool,
  suggestLocations,
} from '../utils/thematicEngine';

interface ThematicHelperProps {
  ownedExpansionIds: Set<string>;
}

function Portrait({
  id,
  name,
  variant = 'hero',
}: {
  id: string;
  name: string;
  variant?: 'hero' | 'villain';
}) {
  const url = getCharacterImage(id);
  const borderClass =
    variant === 'villain'
      ? 'border-red-500 bg-red-950/60'
      : 'border-sky-400 bg-sky-950/60';

  if (url) {
    return (
      <img
        src={url}
        alt={name}
        loading="lazy"
        className={`h-12 w-12 shrink-0 rounded-lg border-2 object-cover shadow-md ${borderClass}`}
      />
    );
  }
  return (
    <div
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border-2 text-sm font-black uppercase text-white ${borderClass}`}
    >
      {name.slice(0, 2)}
    </div>
  );
}

export function ThematicHelper({ ownedExpansionIds }: ThematicHelperProps) {
  const availableVillains = useMemo(
    () => VILLAINS.filter((v) => ownedExpansionIds.has(v.expansionId)),
    [ownedExpansionIds],
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [themeFilter, setThemeFilter] = useState<ThemeTag | 'all'>('all');
  const [selectedVillainId, setSelectedVillainId] = useState<string>(
    () => availableVillains[0]?.id ?? VILLAINS[0].id,
  );
  const [lockedLocationIds, setLockedLocationIds] = useState<Set<string>>(
    new Set(),
  );
  const [rollSeed, setRollSeed] = useState(0);
  const [modSeed, setModSeed] = useState(0);
  const [teamSeed, setTeamSeed] = useState(0);
  const [teamSize, setTeamSize] = useState(4);
  const [poolSize, setPoolSize] = useState(10);
  const [includeAntiHeroes, setIncludeAntiHeroes] = useState(true);
  const [pickedHeroIds, setPickedHeroIds] = useState<Set<string>>(new Set());

  const expansionMap = useMemo(
    () => new Map(EXPANSIONS.map((e) => [e.id, e.name])),
    [],
  );

  const filteredVillains = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return availableVillains.filter((v) => {
      const matchesTheme =
        themeFilter === 'all' || v.themes.includes(themeFilter);
      const matchesQuery =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.themes.some((t) => THEME_LABELS[t].toLowerCase().includes(q));
      return matchesTheme && matchesQuery;
    });
  }, [availableVillains, searchQuery, themeFilter]);

  const activeVillain =
    availableVillains.find((v) => v.id === selectedVillainId) ??
    availableVillains[0];

  const locationSuggestions = useMemo(() => {
    if (!activeVillain) return [];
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

  const suggestedTeam = useMemo(
    () => suggestBalancedTeam(heroPool, teamSize, teamSeed),
    [heroPool, teamSize, teamSeed],
  );

  const villainStats = activeVillain
    ? getVillainBggStat(activeVillain.id)
    : null;

  const activeHeroNames = useMemo(() => {
    if (pickedHeroIds.size > 0) {
      return HEROES.filter((h) => pickedHeroIds.has(h.id)).map((h) => h.name);
    }
    return heroPool.map((p) => p.hero.name);
  }, [pickedHeroIds, heroPool]);

  const matchingEquipment = useMemo(
    () => findEquipmentForHeroes(activeHeroNames, EQUIPMENT_CARDS),
    [activeHeroNames],
  );

  const compatibleTeams = useMemo(() => {
    const picked = HEROES.filter((h) => pickedHeroIds.has(h.id)).map(
      (h) => h.name,
    );
    return findCompatibleTeamDecks(
      picked.length > 0 ? picked : heroPool.slice(0, 4).map((p) => p.hero.name),
      TEAM_DECKS,
    );
  }, [pickedHeroIds, heroPool]);

  const petSuggestions = useMemo(() => {
    if (!activeVillain) return [];
    return suggestCompanions(activeVillain, PET_COMPANIONS).slice(0, 3);
  }, [activeVillain]);

  const symbioteSuggestions = useMemo(() => {
    if (!activeVillain) return [];
    return suggestCompanions(activeVillain, SYMBIOTE_COMPANIONS).slice(0, 3);
  }, [activeVillain]);

  const randomModifiers = useMemo(() => {
    void modSeed;
    const trainingCards = REFERENCE_CARDS.filter(
      (c) => c.category === 'training',
    );
    const battlePlanCards = REFERENCE_CARDS.filter(
      (c) => c.category === 'battle-plan',
    );
    const challenge =
      CHALLENGES[Math.floor(Math.random() * CHALLENGES.length)];
    const training =
      trainingCards[Math.floor(Math.random() * trainingCards.length)];
    const battlePlan =
      battlePlanCards[Math.floor(Math.random() * battlePlanCards.length)];
    return { challenge, training, battlePlan };
  }, [modSeed, activeVillain]);

  function handleSelectVillain(id: string) {
    setSelectedVillainId(id);
    setLockedLocationIds(new Set());
    setPickedHeroIds(new Set());
    setRollSeed((s) => s + 1);
  }

  function handleRandomVillain() {
    const picked = pickRandomVillain(availableVillains, themeFilter);
    if (picked) {
      handleSelectVillain(picked.id);
    }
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
      <div className="rounded-xl border-2 border-amber-500/40 bg-amber-950/30 p-6 text-center text-amber-200">
        Nenhum vilão disponível nas expansões selecionadas. Ative pelo menos uma
        caixa na aba <strong>Coleção</strong>.
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Sidebar: Villain Picker + Randomizer */}
      <aside className="space-y-4 lg:col-span-4">
        <div className="rounded-2xl border-2 border-red-600/40 bg-slate-900/90 p-4 shadow-xl">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Skull className="h-5 w-5 text-red-500" />
              <h2 className="font-black uppercase tracking-wide text-white">
                Vilões ({filteredVillains.length})
              </h2>
            </div>
            <button
              type="button"
              onClick={handleRandomVillain}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-500 px-3 py-1.5 text-xs font-black uppercase tracking-wide text-slate-950 shadow transition hover:bg-amber-400"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Sortear Vilão
            </button>
          </div>

          <div className="mb-3 space-y-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar vilão ou tema..."
                className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 pl-9 pr-3 text-sm text-slate-100 placeholder-slate-500 focus:border-red-500 focus:outline-none"
              />
            </div>

            <select
              value={themeFilter}
              onChange={(e) =>
                setThemeFilter(e.target.value as ThemeTag | 'all')
              }
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-200 focus:border-red-500 focus:outline-none"
            >
              <option value="all">Todos os Temas</option>
              {(Object.keys(THEME_LABELS) as ThemeTag[]).map((tag) => (
                <option key={tag} value={tag}>
                  {THEME_LABELS[tag]}
                </option>
              ))}
            </select>
          </div>

          <div className="max-h-[540px] space-y-2 overflow-y-auto pr-1">
            {filteredVillains.map((villain) => {
              const isSelected = villain.id === activeVillain.id;
              return (
                <button
                  key={villain.id}
                  type="button"
                  onClick={() => handleSelectVillain(villain.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border-2 p-2.5 text-left transition ${
                    isSelected
                      ? 'border-red-500 bg-gradient-to-r from-red-950/80 to-slate-900 text-white shadow-md'
                      : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700 hover:bg-slate-800/70'
                  }`}
                >
                  <Portrait
                    id={villain.id}
                    name={villain.name}
                    variant="villain"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-bold">{villain.name}</div>
                    <div className="truncate text-[11px] text-slate-400">
                      {expansionMap.get(villain.expansionId)}
                    </div>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {villain.themes.slice(0, 2).map((t) => (
                        <span
                          key={t}
                          className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300"
                        >
                          {THEME_LABELS[t]}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="space-y-6 lg:col-span-8">
        {/* Villain Comic Banner */}
        <div className="rounded-2xl border-2 border-red-500/60 bg-gradient-to-r from-red-950/80 via-slate-900 to-indigo-950/60 p-5 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {getCharacterImage(activeVillain.id) ? (
                <img
                  src={getCharacterImage(activeVillain.id)!}
                  alt={activeVillain.name}
                  className="h-20 w-20 rounded-xl border-2 border-amber-400 object-cover shadow-lg"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-xl border-2 border-amber-400 bg-red-900 text-2xl font-black text-white">
                  {activeVillain.name.slice(0, 2)}
                </div>
              )}
              <div>
                <span className="inline-block rounded bg-red-600 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-white">
                  Ameaça Selecionada
                </span>
                <h2 className="mt-1 text-2xl font-black uppercase tracking-tight text-white">
                  {activeVillain.name}
                </h2>
                <p className="text-sm text-slate-300">
                  {expansionMap.get(activeVillain.expansionId)}
                  {activeVillain.comicArcs?.length
                    ? ` • Arcos: ${activeVillain.comicArcs.join(', ')}`
                    : ''}
                </p>
                {villainStats && (
                  <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] font-black uppercase">
                    <span className="rounded bg-amber-500/20 px-2 py-0.5 text-amber-300">
                      Dificuldade: {'★'.repeat(villainStats.difficulty)}
                    </span>
                    <span className="rounded bg-rose-500/20 px-2 py-0.5 text-rose-200">
                      Capangas (H): {villainStats.h}
                    </span>
                    <span className="rounded bg-sky-500/20 px-2 py-0.5 text-sky-200">
                      Outras Ameaças (O): {villainStats.o}
                    </span>
                    {villainStats.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-slate-800 px-2 py-0.5 text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeVillain.themes.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-300"
                >
                  <span>{THEME_ICONS[t]}</span>
                  {THEME_LABELS[t]}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 6 Thematic Locations */}
        <section className="rounded-2xl border-2 border-amber-500/30 bg-slate-900/80 p-5 shadow-lg">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-amber-400" />
              <div>
                <h3 className="font-black uppercase tracking-wide text-white">
                  6 Locais Temáticos
                </h3>
                <p className="text-xs text-slate-400">
                  Trave os locais que deseja manter e re-role os demais.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setRollSeed((s) => s + 1)}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-black uppercase tracking-wide text-slate-950 shadow transition hover:bg-amber-400"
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
                  className={`flex flex-col justify-between rounded-xl border-2 p-3.5 transition ${
                    isLocked
                      ? 'border-amber-400 bg-amber-950/30'
                      : 'border-slate-800 bg-slate-950/70'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-bold text-white">{location.name}</h4>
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
                  </div>
                  <div className="mt-3 space-y-1 border-t border-slate-800/80 pt-2">
                    {reasons.map((r) => (
                      <p key={r} className="text-[11px] font-medium text-emerald-400">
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
        <section className="rounded-2xl border-2 border-sky-500/30 bg-slate-900/80 p-5 shadow-lg">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-sky-400" />
              <div>
                <h3 className="font-black uppercase tracking-wide text-white">
                  Pool de Heróis Temáticos ({heroPool.length} opções)
                </h3>
                <p className="text-xs text-slate-400">
                  Clique para marcar seu time ({pickedHeroIds.size} selecionados)
                  — os Equipamentos e Team Decks abaixo atualizam automaticamente.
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
                Anti-Heróis
              </label>

              <select
                value={poolSize}
                onChange={(e) => setPoolSize(Number(e.target.value))}
                className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-200 focus:border-sky-500 focus:outline-none"
              >
                <option value={6}>Pool: 6</option>
                <option value={8}>Pool: 8</option>
                <option value={10}>Pool: 10</option>
                <option value={12}>Pool: 12</option>
                <option value={16}>Pool: 16</option>
              </select>
            </div>
          </div>

          <div className="mb-4 rounded-xl border border-sky-500/30 bg-sky-950/20 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-black uppercase text-sky-300">
                <span>Time Sugerido ({teamSize} Heróis):</span>
                <select
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 text-xs text-white"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n}P
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setTeamSeed((s) => s + 1)}
                  className="inline-flex items-center gap-1 rounded bg-sky-500 px-2.5 py-1 text-[11px] font-black text-slate-950 hover:bg-sky-400"
                >
                  <Dices className="h-3.5 w-3.5" />
                  Sugerir Outro Time
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPickedHeroIds(new Set(suggestedTeam.map((h) => h.id)))
                  }
                  className="rounded border border-sky-400/40 bg-sky-950 px-2.5 py-1 text-[11px] font-bold text-sky-200 hover:bg-sky-900"
                >
                  Aplicar Time
                </button>
              </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {suggestedTeam.map((h) => (
                <span
                  key={h.id}
                  className="rounded-lg border border-sky-400/40 bg-slate-950 px-2.5 py-1 text-xs font-bold text-white"
                >
                  {h.name}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {heroPool.map(({ hero, reasons }) => {
              const picked = pickedHeroIds.has(hero.id);
              const hStats = getHeroBggStat(hero.id);
              return (
                <button
                  key={hero.id}
                  type="button"
                  onClick={() => togglePickedHero(hero.id)}
                  className={`flex items-center justify-between gap-3 rounded-xl border-2 p-2.5 text-left transition ${
                    picked
                      ? 'border-sky-400 bg-sky-950/40 shadow-md'
                      : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Portrait id={hero.id} name={hero.name} variant="hero" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate font-bold text-white">
                          {hero.name}
                        </span>
                        {hero.isAntiHero && (
                          <span className="shrink-0 rounded bg-purple-500/20 px-1.5 py-0.5 text-[10px] font-bold text-purple-300">
                            Anti-Herói
                          </span>
                        )}
                      </div>
                      <p className="truncate text-[11px] text-slate-400">
                        {expansionMap.get(hero.expansionId)}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-sky-300">
                        {reasons[0]}
                      </p>
                      {hStats && (
                        <div className="mt-1 flex flex-wrap gap-1 text-[9px] font-bold">
                          {hStats.tier && (
                            <span className="rounded bg-slate-800 px-1 py-0.5 text-amber-300">
                              Tier {hStats.tier}
                            </span>
                          )}
                          {hStats.build && (
                            <span
                              className={`rounded px-1 py-0.5 ${BUILD_BADGE_META[hStats.build].color}`}
                            >
                              {BUILD_BADGE_META[hStats.build].icon} {hStats.build}
                            </span>
                          )}
                          {hStats.hasEquipment && (
                            <span className="rounded bg-emerald-500/20 px-1 py-0.5 text-emerald-300">
                              🛠 Equip
                            </span>
                          )}
                          {hStats.tokenGiver && (
                            <span className="rounded bg-amber-500/20 px-1 py-0.5 text-amber-300">
                              +TK
                            </span>
                          )}
                          {hStats.tokenNeeder && (
                            <span className="rounded bg-rose-500/20 px-1 py-0.5 text-rose-300">
                              -TK
                            </span>
                          )}
                          {hStats.isMutant && (
                            <span className="rounded bg-sky-500/20 px-1 py-0.5 text-sky-300">
                              🧬 Mutant
                            </span>
                          )}
                          {hStats.isF4 && (
                            <span className="rounded bg-blue-500/20 px-1 py-0.5 text-blue-300">
                              F4
                            </span>
                          )}
                          {hStats.telepathy && (
                            <span className="rounded bg-purple-500/20 px-1 py-0.5 text-purple-300">
                              🔮 Telepatia
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  <CheckCircle2
                    className={`h-5 w-5 shrink-0 ${
                      picked ? 'text-sky-400' : 'text-slate-700'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </section>

        {/* Equipment, Team Decks & Companions */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Equipment */}
          <section className="rounded-2xl border-2 border-emerald-500/30 bg-slate-900/80 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Wrench className="h-4 w-4 text-emerald-400" />
              <h3 className="text-sm font-black uppercase tracking-wide text-white">
                Equipamentos Compatíveis ({matchingEquipment.length})
              </h3>
            </div>
            {matchingEquipment.length === 0 ? (
              <p className="text-xs text-slate-400">
                Nenhum equipamento específico para os heróis atuais.
              </p>
            ) : (
              <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
                {matchingEquipment.map((eq) => (
                  <div
                    key={eq.id}
                    className="rounded-lg border border-slate-800 bg-slate-950/70 p-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between font-bold text-emerald-300">
                      <span>{eq.name}</span>
                      <span className="text-[11px] text-slate-400">
                        {eq.owner}
                      </span>
                    </div>
                    <p className="mt-1 text-slate-300">
                      <ActionText text={eq.front} />
                    </p>
                    <p className="mt-1 text-[11px] text-amber-300/90">
                      <ActionText text={eq.back} />
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Team Decks & Companions */}
          <section className="space-y-4 rounded-2xl border-2 border-purple-500/30 bg-slate-900/80 p-4">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-purple-400" />
                <h3 className="text-sm font-black uppercase tracking-wide text-white">
                  Team Decks Sugeridos
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {compatibleTeams.slice(0, 6).map((team) => (
                  <span
                    key={team.id}
                    className="rounded-lg border border-purple-500/30 bg-purple-950/40 px-2.5 py-1 text-xs font-semibold text-purple-200"
                  >
                    {team.name} ({team.cardCount})
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-800 pt-3">
              <div className="mb-2 flex items-center gap-2">
                <PawPrint className="h-4 w-4 text-amber-400" />
                <h3 className="text-sm font-black uppercase tracking-wide text-white">
                  Pets & Simbiontes Temáticos
                </h3>
              </div>
              <div className="space-y-1.5 text-xs">
                {petSuggestions.map(({ companion }) => (
                  <div
                    key={companion.id}
                    className="rounded-lg border border-slate-800 bg-slate-950/70 px-2.5 py-1.5"
                  >
                    <span className="font-bold text-amber-300">
                      Pet: {companion.name}
                    </span>{' '}
                    <span className="text-slate-400">
                      — {companion.cards.map((c) => c.name).join(', ')}
                    </span>
                  </div>
                ))}
                {symbioteSuggestions.map(({ companion }) => (
                  <div
                    key={companion.id}
                    className="rounded-lg border border-slate-800 bg-slate-950/70 px-2.5 py-1.5"
                  >
                    <span className="font-bold text-rose-300">
                      Simbionte: {companion.name}
                    </span>{' '}
                    <span className="text-slate-400">
                      — {companion.cards.map((c) => c.name).join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Random Challenge, Training & Commander Solo Suggestions */}
        <section className="rounded-2xl border-2 border-amber-500/30 bg-slate-900/80 p-5 shadow-lg">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Dices className="h-5 w-5 text-amber-400" />
              <div>
                <h3 className="text-sm font-black uppercase tracking-wide text-white">
                  Modificadores Aleatórios (Desafio, Training &amp; Solo)
                </h3>
                <p className="text-xs text-slate-400">
                  Sugestões sorteadas para variar sua partida contra{' '}
                  {activeVillain.name}.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setModSeed((s) => s + 1)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-black uppercase text-slate-950 hover:bg-amber-400"
            >
              <Dices className="h-3.5 w-3.5" />
              Sortear Modificadores
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs">
              <span className="text-[10px] font-black uppercase text-red-400">
                Desafio Sugerido
              </span>
              <h4 className="mt-0.5 font-bold text-white">
                {randomModifiers.challenge.name}
              </h4>
              <p className="mt-1 text-slate-300">
                <ActionText text={randomModifiers.challenge.setup} />
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                <ActionText text={randomModifiers.challenge.rules} />
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs">
              <span className="text-[10px] font-black uppercase text-amber-400">
                Danger Room Training
              </span>
              <h4 className="mt-0.5 font-bold text-white">
                {randomModifiers.training.name} ({randomModifiers.training.tag})
              </h4>
              <p className="mt-1 text-slate-300">
                <ActionText text={randomModifiers.training.text} />
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs">
              <span className="text-[10px] font-black uppercase text-sky-400">
                Commander Solo (Battle Plan)
              </span>
              <h4 className="mt-0.5 font-bold text-white">
                {randomModifiers.battlePlan.name} (
                {randomModifiers.battlePlan.tag})
              </h4>
              <p className="mt-1 text-slate-300">
                <ActionText text={randomModifiers.battlePlan.text} />
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
