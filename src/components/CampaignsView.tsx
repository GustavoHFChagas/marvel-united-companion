import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Swords,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  MapPin,
  Dices,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { OFFICIAL_CAMPAIGNS } from '../data/campaigns';
import {
  CHALLENGES,
  GAUNTLET_MODES,
  REFERENCE_CARDS,
} from '../data/gauntletsAndChallenges';
import { HEROES } from '../data/heroes';
import { LOCATIONS } from '../data/locations';
import { VILLAINS } from '../data/villains';
import {
  CLASSIC_S6_IDS,
  NEW_S6_IDS,
  SINISTER_SIX_MEMBERS,
} from '../data/sinisterSix';
import {
  BUILD_BADGE_META,
  getHeroBggStat,
  getVillainBggStat,
} from '../data/bggStats';
import type { HeroSuggestion } from '../types/marvel';
import {
  suggestBalancedTeam,
  suggestHeroPool,
  suggestLocations,
} from '../utils/thematicEngine';
import { ActionText } from './ActionText';

interface CampaignsViewProps {
  ownedExpansionIds: Set<string>;
}

type SubTab = 'official' | 'gauntlets' | 'challenges';

interface CampaignProgress {
  activeGameIndex: number;
  revealedEvents: string[];
  removedHeroes: string[];
  completedGames: string[];
}

const STORAGE_KEY = 'mu-helper-campaigns-v1';

function loadAllProgress(): Record<string, CampaignProgress> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, CampaignProgress>) : {};
  } catch {
    return {};
  }
}

export function CampaignsView({ ownedExpansionIds }: CampaignsViewProps) {
  const [subTab, setSubTab] = useState<SubTab>('official');
  const [selectedCampaignId, setSelectedCampaignId] = useState(
    OFFICIAL_CAMPAIGNS[0].id,
  );
  const [progressMap, setProgressMap] = useState<
    Record<string, CampaignProgress>
  >(loadAllProgress);
  const [locSeed, setLocSeed] = useState(0);
  const [selectedGauntletId, setSelectedGauntletId] = useState(
    GAUNTLET_MODES[0].id,
  );
  const [gauntletLocSeed, setGauntletLocSeed] = useState(0);
  const [selectedS6Ids, setSelectedS6Ids] = useState<string[]>(CLASSIC_S6_IDS);
  const [campaignTeamSize, setCampaignTeamSize] = useState(3);
  const [campaignTeamSeed, setCampaignTeamSeed] = useState(0);
  const [pickedCampaignHeroes, setPickedCampaignHeroes] = useState<Set<string>>(
    () => new Set(),
  );
  const [gauntletTeamSize, setGauntletTeamSize] = useState(3);
  const [gauntletTeamSeed, setGauntletTeamSeed] = useState(0);
  const [pickedGauntletHeroIds, setPickedGauntletHeroIds] = useState<
    Set<string>
  >(() => new Set());
  const [refFilter, setRefFilter] = useState<
    'all' | 'complication' | 'training' | 'battle-plan'
  >('all');
  const [drawnComplications, setDrawnComplications] = useState<string[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progressMap));
    } catch {
      // ignore
    }
  }, [progressMap]);

  const campaign =
    OFFICIAL_CAMPAIGNS.find((c) => c.id === selectedCampaignId) ??
    OFFICIAL_CAMPAIGNS[0];

  const progress: CampaignProgress = progressMap[campaign.id] ?? {
    activeGameIndex: 0,
    revealedEvents: [],
    removedHeroes: [],
    completedGames: [],
  };

  const activeGame =
    campaign.games[progress.activeGameIndex] ?? campaign.games[0];

  const suggestedLocations = useMemo(() => {
    void locSeed;
    if (!activeGame?.villainId) return [];
    const villain = VILLAINS.find((v) => v.id === activeGame.villainId);
    if (!villain) return [];
    return suggestLocations(villain, LOCATIONS, {
      ownedExpansionIds,
      count: 6,
      jitter: 12,
    });
  }, [activeGame, ownedExpansionIds, locSeed]);

  const activeGauntlet =
    GAUNTLET_MODES.find((g) => g.id === selectedGauntletId) ??
    GAUNTLET_MODES[0];

  const gauntletSetup = useMemo(() => {
    void gauntletLocSeed;
    const foundVillain = activeGauntlet.villainIds
      .map((vid) => VILLAINS.find((v) => v.id === vid))
      .find((v) => Boolean(v));

    const fallbackProfile = {
      id: activeGauntlet.id,
      name: activeGauntlet.name,
      expansionId: 'civil-war',
      themes: ['avengers', 'nyc-street', 'multiverse'] as const,
      signatureLocationIds: [
        'avengers-tower',
        'times-square',
        'shield-helicarrier',
      ],
      nemesisHeroIds: [
        'captain-america-classic',
        'iron-man-civil-war',
        'spider-man',
        'black-panther',
      ],
    };

    const targetVillain = foundVillain ?? {
      ...fallbackProfile,
      themes: [...fallbackProfile.themes],
    };

    return {
      locations: suggestLocations(targetVillain, LOCATIONS, {
        ownedExpansionIds,
        count: 6,
        jitter: 14,
      }),
      heroes: suggestHeroPool(targetVillain, HEROES, {
        ownedExpansionIds,
        poolSize: 10,
      }),
    };
  }, [activeGauntlet, ownedExpansionIds, gauntletLocSeed]);

  const campaignRosterItems = useMemo(() => {
    const names = Array.from(
      new Set([
        ...campaign.startingRoster,
        ...(activeGame?.mandatoryHeroes ?? []),
      ]),
    );
    return names.map((name) => {
      const norm = name.toLowerCase().replace(/[^a-z0-9]/g, '');
      const matched =
        HEROES.find((h) => h.name.toLowerCase().replace(/[^a-z0-9]/g, '') === norm) ??
        HEROES.find((h) => h.id.replace(/[^a-z0-9]/g, '') === norm) ?? {
          id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          name,
          expansionId: 'core',
          isAntiHero: false,
          affiliations: [],
          themes: [],
        };
      const removed = progress.removedHeroes.includes(name);
      const mandatory = Boolean(activeGame?.mandatoryHeroes?.includes(name));
      return { name, hero: matched, removed, mandatory };
    });
  }, [campaign.startingRoster, activeGame, progress.removedHeroes]);

  const campaignSuggestedTeam = useMemo(() => {
    const activeItems = campaignRosterItems.filter((item) => !item.removed);
    const mandatoryItems = activeItems.filter((item) => item.mandatory);
    const optionalPool: HeroSuggestion[] = activeItems
      .filter((item) => !item.mandatory)
      .map((item) => ({
        hero: item.hero,
        score: 10,
        reasons: ['Roster da Campanha'],
      }));

    const mandatoryHeroes = mandatoryItems
      .slice(0, campaignTeamSize)
      .map((item) => item.hero);
    const remainingSlots = Math.max(0, campaignTeamSize - mandatoryHeroes.length);
    const filled = suggestBalancedTeam(
      optionalPool,
      remainingSlots,
      campaignTeamSeed,
    );
    return [...mandatoryHeroes, ...filled];
  }, [campaignRosterItems, campaignTeamSize, campaignTeamSeed]);

  const gauntletSuggestedTeam = useMemo(
    () =>
      suggestBalancedTeam(
        gauntletSetup.heroes,
        gauntletTeamSize,
        gauntletTeamSeed,
      ),
    [gauntletSetup.heroes, gauntletTeamSize, gauntletTeamSeed],
  );

  const sinisterSixSummary = useMemo(() => {
    const members = SINISTER_SIX_MEMBERS.filter((m) =>
      selectedS6Ids.includes(m.id),
    );
    const diffs = members.map((m) => getVillainBggStat(m.id)?.difficulty ?? 3);
    const totalDiff = diffs.reduce((acc, d) => acc + d, 0);
    const avgDiff = members.length > 0 ? totalDiff / members.length : 0;
    const threatLabel =
      avgDiff >= 3.8
        ? 'Extremo / Pesadelo'
        : avgDiff >= 3.3
          ? 'Alto'
          : avgDiff >= 2.6
            ? 'Desafiador'
            : 'Moderado';
    const s1Count = members.filter((m) => m.box === 'S1').length;
    const s3Count = members.filter((m) => m.box === 'S3').length;
    return { count: members.length, totalDiff, avgDiff, threatLabel, s1Count, s3Count };
  }, [selectedS6Ids]);

  function updateProgress(patch: Partial<CampaignProgress>) {
    setProgressMap((prev) => ({
      ...prev,
      [campaign.id]: { ...progress, ...patch },
    }));
  }

  function toggleEvent(eventId: string) {
    const exists = progress.revealedEvents.includes(eventId);
    updateProgress({
      revealedEvents: exists
        ? progress.revealedEvents.filter((e) => e !== eventId)
        : [...progress.revealedEvents, eventId],
    });
  }

  function toggleCompletedGame(gameId: string) {
    const exists = progress.completedGames.includes(gameId);
    updateProgress({
      completedGames: exists
        ? progress.completedGames.filter((g) => g !== gameId)
        : [...progress.completedGames, gameId],
    });
  }

  function toggleRemovedHero(heroName: string) {
    const exists = progress.removedHeroes.includes(heroName);
    updateProgress({
      removedHeroes: exists
        ? progress.removedHeroes.filter((h) => h !== heroName)
        : [...progress.removedHeroes, heroName],
    });
  }

  function drawFourComplications() {
    const pool = REFERENCE_CARDS.filter((c) => c.category === 'complication');
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 4);
    setDrawnComplications(shuffled.map((c) => c.id));
  }

  const filteredRefCards = REFERENCE_CARDS.filter(
    (c) => refFilter === 'all' || c.category === refFilter,
  );

  return (
    <div className="space-y-6">
      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSubTab('official')}
          className={`inline-flex items-center gap-2 rounded-xl border-2 px-4 py-2 text-sm font-black uppercase tracking-wide transition ${
            subTab === 'official'
              ? 'border-amber-400 bg-amber-500 text-slate-950'
              : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700'
          }`}
        >
          <BookOpen className="h-4 w-4" />
          8 Campanhas Oficiais
        </button>
        <button
          type="button"
          onClick={() => setSubTab('gauntlets')}
          className={`inline-flex items-center gap-2 rounded-xl border-2 px-4 py-2 text-sm font-black uppercase tracking-wide transition ${
            subTab === 'gauntlets'
              ? 'border-amber-400 bg-amber-500 text-slate-950'
              : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700'
          }`}
        >
          <Swords className="h-4 w-4" />7 Modos Especiais / Gauntlets
        </button>
        <button
          type="button"
          onClick={() => setSubTab('challenges')}
          className={`inline-flex items-center gap-2 rounded-xl border-2 px-4 py-2 text-sm font-black uppercase tracking-wide transition ${
            subTab === 'challenges'
              ? 'border-amber-400 bg-amber-500 text-slate-950'
              : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700'
          }`}
        >
          <AlertTriangle className="h-4 w-4" />
          Desafios, Training & Solo
        </button>
      </div>

      {/* TAB 1: Official Campaign Decks */}
      {subTab === 'official' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <aside className="space-y-2 lg:col-span-4">
            <div className="rounded-2xl border-2 border-slate-800 bg-slate-900/80 p-4">
              <h2 className="mb-3 font-black uppercase tracking-wide text-white">
                Campaign Decks
              </h2>
              <div className="space-y-2">
                {OFFICIAL_CAMPAIGNS.map((c) => {
                  const p = progressMap[c.id];
                  const done = p?.completedGames.length ?? 0;
                  const active = c.id === campaign.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedCampaignId(c.id)}
                      className={`w-full rounded-xl border-2 p-3 text-left transition ${
                        active
                          ? 'border-amber-400 bg-amber-950/30 text-white'
                          : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold">{c.name}</span>
                        <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                          {done}/{c.games.length}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-400">
                        {c.totalGames} jogos • {c.events.length} eventos
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          <div className="space-y-6 lg:col-span-8">
            {/* Campaign Header */}
            <div className="rounded-2xl border-2 border-amber-500/40 bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-black uppercase text-white">
                    {campaign.name}
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Caixas usadas: {campaign.requiredBoxes.join(', ')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateProgress({
                      activeGameIndex: 0,
                      revealedEvents: [],
                      removedHeroes: [],
                      completedGames: [],
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Resetar Campanha
                </button>
              </div>

              {/* Game Stepper */}
              <div className="mt-4 flex flex-wrap gap-2">
                {campaign.games.map((g, idx) => {
                  const isCurrent = idx === progress.activeGameIndex;
                  const isDone = progress.completedGames.includes(g.id);
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => updateProgress({ activeGameIndex: idx })}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                        isCurrent
                          ? 'border-amber-400 bg-amber-500 text-slate-950'
                          : isDone
                            ? 'border-emerald-500/40 bg-emerald-950/40 text-emerald-300'
                            : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      {isDone && <CheckCircle2 className="h-3.5 w-3.5" />}
                      {g.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Game Card */}
            <div className="rounded-2xl border-2 border-red-500/40 bg-slate-900/80 p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-amber-400">
                    {activeGame.label} {activeGame.modeNote ? `• ${activeGame.modeNote}` : ''}
                  </span>
                  <h3 className="text-xl font-black text-white">
                    {activeGame.title} — vs {activeGame.villain}
                  </h3>
                  {activeGame.villainId && getVillainBggStat(activeGame.villainId) && (
                    <div className="mt-1 flex flex-wrap gap-1.5 text-[10px] font-black uppercase">
                      <span className="rounded bg-amber-500/20 px-2 py-0.5 text-amber-300">
                        Dificuldade: {'★'.repeat(getVillainBggStat(activeGame.villainId)!.difficulty)}
                      </span>
                      <span className="rounded bg-rose-500/20 px-2 py-0.5 text-rose-200">
                        Capangas (H): {getVillainBggStat(activeGame.villainId)!.h}
                      </span>
                      <span className="rounded bg-sky-500/20 px-2 py-0.5 text-sky-200">
                        Outras (O): {getVillainBggStat(activeGame.villainId)!.o}
                      </span>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => toggleCompletedGame(activeGame.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    progress.completedGames.includes(activeGame.id)
                      ? 'bg-emerald-600 text-white'
                      : 'border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {progress.completedGames.includes(activeGame.id)
                    ? 'Jogo Concluído'
                    : 'Marcar Concluído'}
                </button>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs text-slate-300">
                <strong className="text-sky-300">Roster:</strong>{' '}
                {activeGame.rosterNote}
                {activeGame.mandatoryHeroes && (
                  <p className="mt-1 text-amber-300">
                    Obrigatórios: {activeGame.mandatoryHeroes.join(', ')}
                  </p>
                )}
              </div>

              {activeGame.specialSetup.length > 0 && (
                <div>
                  <h4 className="mb-1.5 text-xs font-black uppercase text-slate-400">
                    Special Setup
                  </h4>
                  <ul className="space-y-1 text-xs text-slate-200">
                    {activeGame.specialSetup.map((s) => (
                      <li key={s}>
                        • <ActionText text={s} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="mb-1.5 text-xs font-black uppercase text-slate-400">
                  Triggers & Outcomes
                </h4>
                <ul className="space-y-1 text-xs text-emerald-300">
                  {activeGame.outcomes.map((o) => (
                    <li key={o}>
                      • <ActionText text={o} />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Integrated Thematic Locations for this Scenario */}
              {suggestedLocations.length > 0 && (
                <div className="border-t border-slate-800 pt-4">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-black uppercase text-amber-300">
                      <MapPin className="h-4 w-4" />6 Locais Temáticos Sugeridos
                    </div>
                    <button
                      type="button"
                      onClick={() => setLocSeed((s) => s + 1)}
                      className="inline-flex items-center gap-1 rounded bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-amber-300 hover:bg-slate-700"
                    >
                      <Dices className="h-3.5 w-3.5" />
                      Re-rolar
                    </button>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {suggestedLocations.map(({ location }) => (
                      <div
                        key={location.id}
                        className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs font-semibold text-slate-200"
                      >
                        {location.name}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Starting Roster Selector with Tier, Style & Team Suggestion */}
            <div className="rounded-2xl border-2 border-sky-500/30 bg-slate-900/80 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-black uppercase text-white">
                    Seletor do Roster da Campanha ({pickedCampaignHeroes.size} selecionados)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Clique no card para montar seu time da partida, ou use o botão KO para marcar removidos.
                  </p>
                </div>
              </div>

              {/* Suggested Team Bar */}
              <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-3 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-black uppercase text-sky-300">
                    <span>Time Sugerido:</span>
                    <select
                      value={campaignTeamSize}
                      onChange={(e) => setCampaignTeamSize(Number(e.target.value))}
                      className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 text-xs text-white"
                    >
                      {[2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n}P
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setCampaignTeamSeed((s) => s + 1)}
                      className="inline-flex items-center gap-1 rounded bg-sky-500 px-2.5 py-1 text-[11px] font-black text-slate-950 hover:bg-sky-400"
                    >
                      <Dices className="h-3.5 w-3.5" />
                      Sugerir Outro Time
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPickedCampaignHeroes(
                          new Set(campaignSuggestedTeam.map((h) => h.name)),
                        )
                      }
                      className="rounded border border-sky-400/40 bg-sky-950 px-2.5 py-1 text-[11px] font-bold text-sky-200 hover:bg-sky-900"
                    >
                      Aplicar Time
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {campaignSuggestedTeam.map((h) => {
                    const hs = getHeroBggStat(h.id);
                    return (
                      <span
                        key={h.id}
                        className="rounded-lg border border-sky-400/40 bg-slate-950 px-2.5 py-1 text-xs font-bold text-white"
                      >
                        {h.name} (Tier {hs.tier} • {hs.build && BUILD_BADGE_META[hs.build].icon} {hs.build})
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {campaignRosterItems.map(({ name, hero, removed, mandatory }) => {
                  const picked = pickedCampaignHeroes.has(name);
                  const hs = getHeroBggStat(hero.id);
                  return (
                    <div
                      key={name}
                      onClick={() => {
                        if (removed) return;
                        setPickedCampaignHeroes((prev) => {
                          const next = new Set(prev);
                          if (next.has(name)) next.delete(name);
                          else next.add(name);
                          return next;
                        });
                      }}
                      className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border-2 p-2.5 text-left transition ${
                        removed
                          ? 'border-red-500/40 bg-red-950/30 text-red-300 opacity-75'
                          : picked
                            ? 'border-sky-400 bg-sky-950/40 text-white shadow-md'
                            : 'border-slate-800 bg-slate-950/60 text-slate-200 hover:border-slate-700'
                      }`}
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className={`text-xs font-bold ${removed ? 'line-through' : ''}`}>
                            {picked ? '✓ ' : ''}
                            {name}
                          </span>
                          {mandatory && (
                            <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[9px] font-black uppercase text-amber-300">
                              Obrigatório
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-1 text-[9px] font-bold">
                          <span className="rounded bg-slate-800 px-1.5 py-0.5 text-amber-300">
                            Tier {hs.tier}
                          </span>
                          {hs.build && (
                            <span className={`rounded px-1.5 py-0.5 ${BUILD_BADGE_META[hs.build].color}`}>
                              {BUILD_BADGE_META[hs.build].icon} {hs.build}
                            </span>
                          )}
                          {hs.hasEquipment && (
                            <span className="rounded bg-emerald-500/20 px-1 py-0.5 text-emerald-300">
                              🛠 Equip
                            </span>
                          )}
                          {hs.tokenGiver && (
                            <span className="rounded bg-amber-500/20 px-1 py-0.5 text-amber-300">
                              +TK
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleRemovedHero(name);
                        }}
                        title={removed ? 'Restaurar ao Roster' : 'Marcar KO / Removido'}
                        className={`shrink-0 rounded-lg border px-2 py-1 text-[10px] font-black uppercase transition ${
                          removed
                            ? 'border-emerald-500/40 bg-emerald-950/50 text-emerald-300 hover:bg-emerald-900'
                            : 'border-rose-500/30 bg-rose-950/30 text-rose-300 hover:bg-rose-900'
                        }`}
                      >
                        {removed ? (
                          'Restaurar'
                        ) : (
                          <span className="inline-flex items-center gap-1">
                            <XCircle className="h-3 w-3" /> KO
                          </span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Campaign Events */}
            <div className="rounded-2xl border-2 border-slate-800 bg-slate-900/80 p-5">
              <h3 className="mb-3 text-sm font-black uppercase text-white">
                Campaign Events ({progress.revealedEvents.length}/
                {campaign.events.length} revelados)
              </h3>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {campaign.events.map((ev) => {
                  const revealed = progress.revealedEvents.includes(ev.id);
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => toggleEvent(ev.id)}
                      className={`rounded-xl border-2 p-3 text-left transition ${
                        revealed
                          ? 'border-amber-400 bg-amber-950/30'
                          : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-amber-400">
                          {ev.id} — {ev.title}
                        </span>
                        <span className="text-[10px] font-bold uppercase text-slate-400">
                          {revealed ? 'Revelado' : 'Oculto'}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-300">
                        <ActionText text={ev.effect} />
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 7 Gauntlets / Big Box Modes */}
      {subTab === 'gauntlets' && (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            {GAUNTLET_MODES.map((g) => {
              const isSelected = g.id === activeGauntlet.id;
              return (
                <div
                  key={g.id}
                  onClick={() => setSelectedGauntletId(g.id)}
                  className={`cursor-pointer rounded-2xl border-2 p-5 shadow-lg transition ${
                    isSelected
                      ? 'border-amber-400 bg-slate-900'
                      : 'border-slate-800 bg-slate-900/70 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-black text-white">{g.name}</h3>
                    <span className="rounded bg-red-600 px-2 py-0.5 text-[10px] font-black text-white">
                      {g.season}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-300">{g.summary}</p>
                  <div className="mt-3">
                    <h4 className="text-[11px] font-black uppercase text-amber-400">
                      Etapas
                    </h4>
                    <ul className="mt-1 space-y-1 text-xs text-slate-200">
                      {g.stages.map((s) => (
                        <li key={s}>• {s}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-3 border-t border-slate-800 pt-2">
                    <h4 className="text-[11px] font-black uppercase text-sky-400">
                      Regras Especiais
                    </h4>
                    <ul className="mt-1 space-y-1 text-xs text-slate-300">
                      {g.specialRules.map((r) => (
                        <li key={r}>
                          • <ActionText text={r} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Thematic Locations & Hero Pool for Selected Gauntlet */}
          <div className="rounded-2xl border-2 border-amber-500/40 bg-slate-900/90 p-5 shadow-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-amber-400" />
                <div>
                  <h3 className="font-black uppercase text-white">
                    Setup Temático: {activeGauntlet.name}
                  </h3>
                  <p className="text-xs text-slate-400">
                    6 Locais Temáticos + Pool de 10 Heróis conectados à história
                    deste modo.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setGauntletLocSeed((s) => s + 1)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-black text-slate-950 hover:bg-amber-400"
              >
                <Dices className="h-3.5 w-3.5" />
                Re-rolar Locais
              </button>
            </div>

            <div className="grid gap-2 sm:grid-cols-3">
              {gauntletSetup.locations.map(({ location }) => (
                <div
                  key={location.id}
                  className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs font-semibold text-slate-200"
                >
                  {location.name}
                </div>
              ))}
            </div>

            <div className="border-t border-slate-800 pt-3 space-y-3">
              <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-3 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-black uppercase text-sky-300">
                    <span>Time Sugerido:</span>
                    <select
                      value={gauntletTeamSize}
                      onChange={(e) => setGauntletTeamSize(Number(e.target.value))}
                      className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 text-xs text-white"
                    >
                      {[2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n}P
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setGauntletTeamSeed((s) => s + 1)}
                      className="inline-flex items-center gap-1 rounded bg-sky-500 px-2.5 py-1 text-[11px] font-black text-slate-950 hover:bg-sky-400"
                    >
                      <Dices className="h-3.5 w-3.5" />
                      Sugerir Outro Time
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPickedGauntletHeroIds(
                          new Set(gauntletSuggestedTeam.map((h) => h.id)),
                        )
                      }
                      className="rounded border border-sky-400/40 bg-sky-950 px-2.5 py-1 text-[11px] font-bold text-sky-200 hover:bg-sky-900"
                    >
                      Aplicar Time
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {gauntletSuggestedTeam.map((h) => {
                    const hs = getHeroBggStat(h.id);
                    return (
                      <span
                        key={h.id}
                        className="rounded-lg border border-sky-400/40 bg-slate-950 px-2.5 py-1 text-xs font-bold text-white"
                      >
                        {h.name} (Tier {hs.tier} • {hs.build && BUILD_BADGE_META[hs.build].icon} {hs.build})
                      </span>
                    );
                  })}
                </div>
              </div>

              <p className="text-xs font-black uppercase text-sky-400">
                Pool de Heróis Temáticos ({pickedGauntletHeroIds.size} selecionados)
              </p>
              <div className="flex flex-wrap gap-1.5">
                {gauntletSetup.heroes.map(({ hero, reasons }) => {
                  const hs = getHeroBggStat(hero.id);
                  const picked = pickedGauntletHeroIds.has(hero.id);
                  return (
                    <button
                      key={hero.id}
                      type="button"
                      onClick={() =>
                        setPickedGauntletHeroIds((prev) => {
                          const next = new Set(prev);
                          if (next.has(hero.id)) next.delete(hero.id);
                          else next.add(hero.id);
                          return next;
                        })
                      }
                      title={reasons[0]}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                        picked
                          ? 'border-sky-400 bg-sky-600 text-white'
                          : 'border-sky-500/30 bg-sky-950/30 text-sky-200 hover:border-sky-400'
                      }`}
                    >
                      {picked ? '✓ ' : ''}
                      {hero.name} • Tier {hs.tier}
                      {hs.build ? ` • ${BUILD_BADGE_META[hs.build].icon} ${hs.build}` : ''}
                      {hs.tokenGiver ? ' (+TK)' : ''}
                      {hs.hasEquipment ? ' 🛠' : ''}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sinister Six Assembled Picker (6/22 modular villains) */}
          {(activeGauntlet.id === 'gauntlet-sinister6-s1' ||
            activeGauntlet.id === 'gauntlet-max-carnage') && (
            <div className="rounded-2xl border-2 border-red-500/40 bg-slate-900/90 p-5 shadow-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-black uppercase text-white">
                    Montar Sexteto Sinistro Assembled ({selectedS6Ids.length}/6)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Escolha quais 6 dos 22 vilões modulares farão parte do
                    Sexteto nesta partida.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedS6Ids(CLASSIC_S6_IDS)}
                    className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-bold text-slate-200 hover:bg-slate-700"
                  >
                    Clássico (S1)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedS6Ids(NEW_S6_IDS)}
                    className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-bold text-slate-200 hover:bg-slate-700"
                  >
                    Novo Sexteto (S3)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const shuffled = [...SINISTER_SIX_MEMBERS]
                        .sort(() => Math.random() - 0.5)
                        .slice(0, 6)
                        .map((m) => m.id);
                      setSelectedS6Ids(shuffled);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-2.5 py-1 text-xs font-black text-slate-950 hover:bg-amber-400"
                  >
                    <Dices className="h-3.5 w-3.5" />
                    Sortear 6
                  </button>
                </div>
              </div>

              {/* Combined & Individual Sinister Six Difficulty Banner */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/40 bg-amber-950/30 px-4 py-3 text-xs">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-black uppercase text-amber-300">
                    🎯 Dificuldade Combinada ({sinisterSixSummary.count}/6):
                  </span>
                  <span className="rounded bg-slate-950 px-2 py-0.5 font-bold text-white">
                    Soma: {sinisterSixSummary.totalDiff}/{sinisterSixSummary.count * 5} ★
                  </span>
                  <span className="rounded bg-slate-950 px-2 py-0.5 font-bold text-amber-300">
                    Média: {sinisterSixSummary.avgDiff.toFixed(1)} ★
                  </span>
                  <span className="rounded bg-red-600/30 px-2 py-0.5 font-black uppercase text-red-200">
                    Nível: {sinisterSixSummary.threatLabel}
                  </span>
                </div>
                <span className="text-[11px] text-slate-300">
                  S1: {sinisterSixSummary.s1Count} • S3: {sinisterSixSummary.s3Count}
                </span>
              </div>

              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {SINISTER_SIX_MEMBERS.map((member) => {
                  const chosen = selectedS6Ids.includes(member.id);
                  const vs = getVillainBggStat(member.id);
                  const diff = vs?.difficulty ?? 3;
                  return (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() =>
                        setSelectedS6Ids((prev) =>
                          prev.includes(member.id)
                            ? prev.filter((id) => id !== member.id)
                            : prev.length < 6
                              ? [...prev, member.id]
                              : prev,
                        )
                      }
                      className={`rounded-xl border-2 p-2.5 text-left text-xs transition ${
                        chosen
                          ? 'border-red-500 bg-red-950/40 text-white'
                          : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-bold">
                        <span>
                          {chosen ? '✓ ' : ''}
                          {member.name} ({member.box})
                        </span>
                        <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-black text-amber-300">
                          Diff: {'★'.repeat(diff)}{'☆'.repeat(5 - diff)} ({diff}/5)
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-300">
                        <ActionText text={`[BAM!] ${member.bam}`} />
                      </p>
                      <p className="mt-1 text-[10px] text-sky-300">
                        Weak Spot: <ActionText text={member.weakSpot} /> • HP: {member.health}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Challenges & Reference Cards */}
      {subTab === 'challenges' && (
        <div className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CHALLENGES.map((ch) => (
              <div
                key={ch.id}
                className="rounded-xl border border-slate-800 bg-slate-900/80 p-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white">{ch.name}</h3>
                  <span className="text-[10px] font-bold text-amber-300">
                    {ch.players}P
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">{ch.source}</p>
                <p className="mt-2 text-xs text-sky-300">
                  <strong>Setup:</strong> <ActionText text={ch.setup} />
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  <ActionText text={ch.rules} />
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border-2 border-slate-800 bg-slate-900/80 p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-amber-400" />
                <h3 className="font-black uppercase text-white">
                  Complications, Danger Room Training & Battle Plan Cards
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={drawFourComplications}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-black text-slate-950 hover:bg-amber-400"
                >
                  <Dices className="h-3.5 w-3.5" />
                  Sortear 4 Complications
                </button>
                <select
                  value={refFilter}
                  onChange={(e) =>
                    setRefFilter(e.target.value as typeof refFilter)
                  }
                  className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-200"
                >
                  <option value="all">Todas ({REFERENCE_CARDS.length})</option>
                  <option value="complication">Complications (12)</option>
                  <option value="training">Danger Room Training (12)</option>
                  <option value="battle-plan">Commander Solo Battle Plan (12)</option>
                </select>
              </div>
            </div>

            {drawnComplications.length > 0 && (
              <div className="mb-4 rounded-xl border border-amber-500/40 bg-amber-950/30 p-3">
                <p className="mb-1 text-xs font-black uppercase text-amber-300">
                  4 Complications Sorteadas para o Master Plan:
                </p>
                <div className="flex flex-wrap gap-2">
                  {drawnComplications.map((id) => {
                    const card = REFERENCE_CARDS.find((c) => c.id === id);
                    return card ? (
                      <span
                        key={id}
                        className="rounded bg-slate-950 px-2.5 py-1 text-xs font-bold text-amber-200"
                      >
                        {card.name}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
            )}

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredRefCards.map((card) => (
                <div
                  key={card.id}
                  className="rounded-lg border border-slate-800 bg-slate-950/70 p-3 text-xs"
                >
                  <div className="flex items-center justify-between font-bold text-white">
                    <span>{card.name}</span>
                    {card.tag && (
                      <span className="text-[10px] text-amber-300">
                        {card.tag}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-slate-300">
                    <ActionText text={card.text} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
