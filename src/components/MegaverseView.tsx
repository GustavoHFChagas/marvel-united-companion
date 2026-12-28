import { useEffect, useMemo, useState } from 'react';
import {
  Map as MapIcon,
  Upload,
  Download,
  CheckCircle2,
  Star,
  MapPin,
  Dices,
  RotateCcw,
  AlertTriangle,
  Trophy,
  ChevronDown,
  ChevronUp,
  Swords,
  KeyRound,
  Users,
  Heart,
  Skull,
  Clock,
  Sparkles,
} from 'lucide-react';
import {
  DEFAULT_MEGAVERSE_SAVE,
  MEGAVERSE_SECTIONS,
  MEGAVERSE_TAG_META,
  MegaverseSave,
  MegaverseTagKey,
  MegaverseVillainNode,
} from '../data/megaverse';
import type { HeroSuggestion } from '../types/marvel';
import { LOCATIONS } from '../data/locations';
import { HEROES } from '../data/heroes';
import { VILLAINS } from '../data/villains';
import { getCharacterImage } from '../utils/imageHelper';
import {
  BUILD_BADGE_META,
  getHeroBggStat,
  getVillainBggStat,
} from '../data/bggStats';
import {
  suggestBalancedTeam,
  suggestHeroPool,
  suggestLocations,
} from '../utils/thematicEngine';
import {
  SECTION_GRAPHS,
  buildFallbackSectionGraph,
  GraphNode,
} from '../data/megaverseGraph';
import {
  applyGateUnlock,
  applyNodeRewards,
  canAffordGate,
  computeReachableNodeIds,
} from '../utils/megaverseEngine';
import { MegaverseGraphBoard } from './MegaverseGraphBoard';

interface MegaverseViewProps {
  ownedExpansionIds: Set<string>;
}

type MegaverseTab = 'play' | 'spend' | 'heroes' | 'score';

const STORAGE_KEY = 'mu-helper-megaverse-save-v1';

function loadSave(): MegaverseSave {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return { ...DEFAULT_MEGAVERSE_SAVE, ...(JSON.parse(raw) as MegaverseSave) };
    }
  } catch {
    // fallback
  }
  return DEFAULT_MEGAVERSE_SAVE;
}

function formatHeroKey(key: string): string {
  return key
    .split('_')
    .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
    .join(' ');
}

export function MegaverseView({ ownedExpansionIds }: MegaverseViewProps) {
  const [save, setSave] = useState<MegaverseSave>(loadSave);
  const [mvTab, setMvTab] = useState<MegaverseTab>('play');
  const [selectedSectionId, setSelectedSectionId] = useState('JOURNEY');
  const [selectedNode, setSelectedNode] =
    useState<MegaverseVillainNode | null>(
      () =>
        MEGAVERSE_SECTIONS.find((s) => s.id === 'JOURNEY')?.villains[0] ?? null,
    );
  const [battleHeroKeys, setBattleHeroKeys] = useState<string[]>([]);
  const [heroFilter, setHeroFilter] = useState<
    'all' | 'ready' | 'cooldown' | 'dead'
  >('all');
  const [showMiniMap, setShowMiniMap] = useState(true);
  const [showImportModal, setShowImportModal] = useState(false);
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState('');
  const [rollSeed, setRollSeed] = useState(0);
  const [mvTeamSize, setMvTeamSize] = useState(3);
  const [mvTeamSeed, setMvTeamSeed] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch {
      // ignore
    }
  }, [save]);

  const activeSection =
    MEGAVERSE_SECTIONS.find((s) => s.id === selectedSectionId) ??
    MEGAVERSE_SECTIONS[0];

  const isAvxSection =
    activeSection.id === 'XMEN_CENTER' ||
    activeSection.id === 'AVENGERS_CENTER';
  const requiredArea = isAvxSection ? 'AVX' : 'MULTIVERSE';

  const completedSet = useMemo(
    () => new Set(save.completedBtns),
    [save.completedBtns],
  );

  const activeGraph = useMemo(
    () =>
      SECTION_GRAPHS[activeSection.id] ??
      buildFallbackSectionGraph(
        activeSection.id,
        activeSection.villains,
        activeSection.unlocks,
      ),
    [activeSection],
  );

  const reachableIds = useMemo(
    () => computeReachableNodeIds(activeGraph, completedSet),
    [activeGraph, completedSet],
  );

  const gateEntries = useMemo(() => {
    const affordable: Array<{
      sectionName: string;
      graph: (typeof SECTION_GRAPHS)[string];
      node: GraphNode;
      targetLabel: string;
      costLabel: string;
    }> = [];
    const locked: Array<{
      sectionName: string;
      node: GraphNode;
      targetLabel: string;
      costLabel: string;
    }> = [];

    for (const sec of MEGAVERSE_SECTIONS) {
      const g =
        SECTION_GRAPHS[sec.id] ??
        buildFallbackSectionGraph(sec.id, sec.villains, sec.unlocks);
      const reach = computeReachableNodeIds(g, completedSet);
      for (const node of g.nodes) {
        if (
          node.type === 'gate' &&
          reach.has(node.id) &&
          !completedSet.has(node.id)
        ) {
          const downstreamNodes = g.edges
            .filter(([from]) => from === node.id)
            .map(([, to]) => g.nodes.find((n) => n.id === to))
            .filter((n): n is GraphNode => Boolean(n));
          const targetLabel =
            downstreamNodes.length > 0
              ? downstreamNodes.map((n) => n.label).join(' + ')
              : node.label;
          const costLabel = Object.entries(node.gateCost ?? {})
            .map(([tag, amt]) => {
              const meta = MEGAVERSE_TAG_META[tag as MegaverseTagKey];
              return `${amt} ${meta?.icon ?? ''} ${meta?.label ?? tag}`;
            })
            .join(' + ');

          if (canAffordGate(node, save)) {
            affordable.push({
              sectionName: sec.name,
              graph: g,
              node,
              targetLabel,
              costLabel,
            });
          } else {
            locked.push({
              sectionName: sec.name,
              node,
              targetLabel,
              costLabel,
            });
          }
        }
      }
    }
    return { affordable, locked };
  }, [completedSet, save]);

  const readyGates = gateEntries.affordable;
  const lockedReachableGates = gateEntries.locked;

  const readyGraphUnlocks = useMemo(() => {
    const list: Array<{ sectionName: string; node: GraphNode }> = [];
    for (const sec of MEGAVERSE_SECTIONS) {
      const g =
        SECTION_GRAPHS[sec.id] ??
        buildFallbackSectionGraph(sec.id, sec.villains, sec.unlocks);
      const reach = computeReachableNodeIds(g, completedSet);
      for (const node of g.nodes) {
        if (
          (node.type === 'hero' || node.type === 'unlock') &&
          reach.has(node.id) &&
          !completedSet.has(node.id)
        ) {
          list.push({ sectionName: sec.name, node });
        }
      }
    }
    return list;
  }, [completedSet]);

  const defeatedVillainsList = useMemo(() => {
    const list: Array<{
      sectionName: string;
      node: MegaverseVillainNode;
    }> = [];
    for (const sec of MEGAVERSE_SECTIONS) {
      for (const v of sec.villains) {
        if (completedSet.has(v.id)) {
          list.push({ sectionName: sec.name, node: v });
        }
      }
    }
    return list;
  }, [completedSet]);

  const totalStarsEarned = useMemo(
    () => defeatedVillainsList.reduce((acc, item) => acc + item.node.stars, 0),
    [defeatedVillainsList],
  );

  const totalVillainNodes = useMemo(
    () => MEGAVERSE_SECTIONS.reduce((acc, s) => acc + s.villains.length, 0),
    [],
  );

  const matchedVillain = useMemo(() => {
    if (!selectedNode) return null;
    return (
      VILLAINS.find(
        (v) =>
          v.id === selectedNode.villainId ||
          v.name.toLowerCase() === selectedNode.name.toLowerCase(),
      ) ?? null
    );
  }, [selectedNode]);

  const nodeLocations = useMemo(() => {
    void rollSeed;
    if (!matchedVillain) return [];
    return suggestLocations(matchedVillain, LOCATIONS, {
      ownedExpansionIds,
      count: 6,
      jitter: 14,
    });
  }, [matchedVillain, ownedExpansionIds, rollSeed]);

  const nodeHeroes = useMemo(() => {
    if (!matchedVillain) return [];
    return suggestHeroPool(matchedVillain, HEROES, {
      ownedExpansionIds,
      poolSize: 8,
    });
  }, [matchedVillain, ownedExpansionIds]);

  const heroEntries = useMemo(
    () => Object.entries(save.heroes),
    [save.heroes],
  );

  const eligibleBattleHeroes = useMemo(() => {
    return heroEntries.filter(([, h]) => {
      if (h.dead) return false;
      if (h.crossover) return true;
      return h.area === requiredArea || h.area === 'BOTH';
    });
  }, [heroEntries, requiredArea]);

  const mvAvailableHeroPool = useMemo<HeroSuggestion[]>(() => {
    const rested = eligibleBattleHeroes.filter(([, h]) => h.cooldown === 0);
    const source =
      rested.length >= mvTeamSize ? rested : eligibleBattleHeroes;
    const thematicIds = new Set(nodeHeroes.map((n) => n.hero.id));

    return source
      .map(([key, h]) => {
        const normKey = key.toLowerCase().replace(/[^a-z0-9]/g, '');
        const matched =
          HEROES.find((hero) => hero.id.replace(/[^a-z0-9]/g, '') === normKey) ??
          HEROES.find(
            (hero) => hero.name.toLowerCase().replace(/[^a-z0-9]/g, '') === normKey,
          ) ?? {
            id: key.toLowerCase().replace(/_/g, '-'),
            name: formatHeroKey(key),
            expansionId: 'multiverse-core',
            isAntiHero: false,
            affiliations: [],
            themes: [],
          };
        const isThematic = thematicIds.has(matched.id);
        return {
          hero: matched,
          score: (h.cooldown === 0 ? 50 : 0) + (isThematic ? 20 : 0),
          reasons: [
            h.cooldown === 0
              ? 'Disponível no seu save'
              : `Em descanso (⏳${h.cooldown})`,
          ],
        };
      })
      .sort((a, b) => b.score - a.score);
  }, [eligibleBattleHeroes, mvTeamSize, nodeHeroes]);

  const mvSuggestedTeam = useMemo(
    () => suggestBalancedTeam(mvAvailableHeroPool, mvTeamSize, mvTeamSeed),
    [mvAvailableHeroPool, mvTeamSize, mvTeamSeed],
  );

  function selectSection(id: string) {
    setSelectedSectionId(id);
    const sec = MEGAVERSE_SECTIONS.find((s) => s.id === id);
    setSelectedNode(sec?.villains[0] ?? null);
    setBattleHeroKeys([]);
  }

  function toggleBattleHero(key: string) {
    setBattleHeroKeys((prev) =>
      prev.includes(key)
        ? prev.filter((k) => k !== key)
        : prev.length < 4
          ? [...prev, key]
          : prev,
    );
  }

  function recordBattleVictory() {
    if (!selectedNode) return;
    const graphNode = activeGraph.nodes.find((n) => n.id === selectedNode.id);
    setSave((prev) => {
      const nextHeroes = { ...prev.heroes };
      // Decrement cooldown on resting heroes, then apply cooldown=2 to battle heroes
      for (const [k, h] of Object.entries(nextHeroes)) {
        if (battleHeroKeys.includes(k)) {
          nextHeroes[k] = { ...h, cooldown: 2 };
        } else if (h.cooldown > 0) {
          nextHeroes[k] = { ...h, cooldown: Math.max(0, h.cooldown - 1) };
        }
      }
      const updated = { ...prev, heroes: nextHeroes };
      if (graphNode) {
        return applyNodeRewards(graphNode, updated);
      }
      const nextCompleted = prev.completedBtns.includes(selectedNode.id)
        ? prev.completedBtns
        : [...prev.completedBtns, selectedNode.id];
      return { ...updated, completedBtns: nextCompleted };
    });
    setBattleHeroKeys([]);
  }

  function handlePayGate(
    node: GraphNode,
    graphOverride?: (typeof SECTION_GRAPHS)[string],
  ) {
    const graph = graphOverride ?? activeGraph;
    setSave((prev) => {
      const afterGate = applyGateUnlock(node, prev);
      if (afterGate === prev) return prev;
      let next = afterGate;
      const downstream = graph.edges
        .filter(([from]) => from === node.id)
        .map(([, to]) => graph.nodes.find((n) => n.id === to))
        .filter(
          (n): n is GraphNode =>
            Boolean(n) && (n!.type === 'hero' || n!.type === 'unlock'),
        );
      for (const target of downstream) {
        next = applyNodeRewards(target, next);
        if (target.type === 'unlock' && !next.misc.includes(target.label)) {
          next = { ...next, misc: [...next.misc, target.label] };
        }
      }
      return next;
    });
  }

  function handleClaimHeroOrUnlock(node: GraphNode) {
    setSave((prev) => {
      const next = applyNodeRewards(node, prev);
      if (node.type === 'unlock' && !next.misc.includes(node.label)) {
        return { ...next, misc: [...next.misc, node.label] };
      }
      return next;
    });
  }

  function recordBattleDefeat() {
    if (battleHeroKeys.length === 0) return;
    setSave((prev) => {
      const nextHeroes = { ...prev.heroes };
      for (const k of battleHeroKeys) {
        if (nextHeroes[k]) {
          nextHeroes[k] = { ...nextHeroes[k], dead: true, cooldown: 0 };
        }
      }
      return { ...prev, heroes: nextHeroes };
    });
    setBattleHeroKeys([]);
  }

  function toggleNodeCompleted(nodeId: string) {
    setSave((prev) => {
      const exists = prev.completedBtns.includes(nodeId);
      return {
        ...prev,
        completedBtns: exists
          ? prev.completedBtns.filter((id) => id !== nodeId)
          : [...prev.completedBtns, nodeId],
      };
    });
  }

  function adjustTag(tag: MegaverseTagKey, delta: number) {
    setSave((prev) => ({
      ...prev,
      tags: {
        ...prev.tags,
        [tag]: Math.max(0, (prev.tags[tag] ?? 0) + delta),
      },
    }));
  }

  function adjustActionToken(
    token: 'MOVE' | 'FIGHT' | 'HEROIC' | 'WILD',
    delta: number,
  ) {
    setSave((prev) => ({
      ...prev,
      actionTokens: {
        ...prev.actionTokens,
        [token]: Math.max(0, (prev.actionTokens[token] ?? 0) + delta),
      },
    }));
  }

  function toggleUnlockItem(label: string) {
    setSave((prev) => {
      const exists = prev.misc.includes(label);
      return {
        ...prev,
        misc: exists
          ? prev.misc.filter((item) => item !== label)
          : [...prev.misc, label],
      };
    });
  }

  function toggleInfinityStone(stone: string) {
    setSave((prev) => {
      const exists = prev.infinityStones.includes(stone);
      return {
        ...prev,
        infinityStones: exists
          ? prev.infinityStones.filter((s) => s !== stone)
          : [...prev.infinityStones, stone],
      };
    });
  }

  function adjustSpecialReward(key: string, delta: number) {
    setSave((prev) => ({
      ...prev,
      specialRewards: {
        ...prev.specialRewards,
        [key]: Math.max(0, (prev.specialRewards[key] ?? 0) + delta),
      },
    }));
  }

  function toggleHeroDead(key: string) {
    setSave((prev) => {
      const h = prev.heroes[key];
      if (!h) return prev;
      return {
        ...prev,
        heroes: {
          ...prev.heroes,
          [key]: { ...h, dead: !h.dead, cooldown: 0 },
        },
      };
    });
  }

  function setHeroCooldown(key: string, value: number) {
    setSave((prev) => {
      const h = prev.heroes[key];
      if (!h) return prev;
      return {
        ...prev,
        heroes: {
          ...prev.heroes,
          [key]: { ...h, cooldown: Math.max(0, Math.min(2, value)) },
        },
      };
    });
  }

  function spendPortalOnHero(key: string) {
    setSave((prev) => {
      const portals = prev.specialRewards.PORTAL ?? 0;
      const h = prev.heroes[key];
      if (!h || h.crossover || portals <= 0) return prev;
      return {
        ...prev,
        specialRewards: {
          ...prev.specialRewards,
          PORTAL: portals - 1,
        },
        heroes: {
          ...prev.heroes,
          [key]: { ...h, crossover: true },
        },
      };
    });
  }

  function handleImportSave() {
    try {
      const parsed = JSON.parse(importText) as Partial<MegaverseSave>;
      setSave({ ...DEFAULT_MEGAVERSE_SAVE, ...parsed });
      setImportError('');
      setShowImportModal(false);
    } catch {
      setImportError('JSON inválido. Cole o código completo do Save.');
    }
  }

  function handleExportSave() {
    const blob = new Blob([JSON.stringify(save, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'megaverse-save.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  const displayedTags: MegaverseTagKey[] = [
    'KEY',
    'GEAR',
    'BRAIN',
    'BOLT',
    'DNA',
    'HOURGLASS',
    'MAGIC',
    'PLANET',
    'EYE',
    'FLAG',
    'SPARKLE',
    'STAR',
  ];

  const filteredHeroes = heroEntries.filter(([, h]) => {
    if (heroFilter === 'ready') return !h.dead && h.cooldown === 0;
    if (heroFilter === 'cooldown') return !h.dead && h.cooldown > 0;
    if (heroFilter === 'dead') return h.dead;
    return true;
  });

  const deadCount = heroEntries.filter(([, h]) => h.dead).length;
  const exhaustedCount = heroEntries.filter(
    ([, h]) => !h.dead && h.cooldown > 0,
  ).length;

  return (
    <div className="space-y-5">
      {/* Top Bar: Stats + Sub-navigation + Import/Export */}
      <div className="rounded-2xl border-2 border-indigo-500/50 bg-gradient-to-r from-indigo-950/70 via-slate-900 to-purple-950/60 p-4 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-slate-950 shadow">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-black uppercase text-white">
                Megaverse v2.1 — Companion Tracker
              </h2>
              <p className="text-xs text-slate-300">
                <strong className="text-amber-300">{totalStarsEarned} 🏆</strong>{' '}
                • {defeatedVillainsList.length}/{totalVillainNodes} vilões •{' '}
                Portais:{' '}
                <strong className="text-orange-300">
                  🌀 {save.specialRewards.PORTAL ?? 0}
                </strong>{' '}
                • Heróis: {heroEntries.length - deadCount} ativos (
                {exhaustedCount} exaustos, {deadCount} mortos)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setImportText(JSON.stringify(save, null, 2));
                setShowImportModal(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-950/40 px-3 py-1.5 text-xs font-bold text-sky-200 hover:bg-sky-900/50"
            >
              <Upload className="h-3.5 w-3.5" />
              Importar Save
            </button>
            <button
              type="button"
              onClick={handleExportSave}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-3 py-1.5 text-xs font-bold text-emerald-200 hover:bg-emerald-900/50"
            >
              <Download className="h-3.5 w-3.5" />
              Exportar JSON
            </button>
            <button
              type="button"
              onClick={() => setSave(DEFAULT_MEGAVERSE_SAVE)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* 4 Dedicated Megaverse Tabs */}
        <div className="flex flex-wrap gap-2 border-t border-slate-800/80 pt-3">
          <button
            type="button"
            onClick={() => setMvTab('play')}
            className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-xs font-black uppercase transition ${
              mvTab === 'play'
                ? 'border-amber-400 bg-amber-500 text-slate-950'
                : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
            }`}
          >
            <Swords className="h-4 w-4" />
            Jogar (Mapa &amp; Batalha)
          </button>
          <button
            type="button"
            onClick={() => setMvTab('spend')}
            className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-xs font-black uppercase transition ${
              mvTab === 'spend'
                ? 'border-amber-400 bg-amber-500 text-slate-950'
                : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
            }`}
          >
            <KeyRound className="h-4 w-4" />
            Gastar &amp; Unlock
          </button>
          <button
            type="button"
            onClick={() => setMvTab('heroes')}
            className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-xs font-black uppercase transition ${
              mvTab === 'heroes'
                ? 'border-amber-400 bg-amber-500 text-slate-950'
                : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
            }`}
          >
            <Users className="h-4 w-4" />
            Heróis (Cansaço &amp; Mortos)
          </button>
          <button
            type="button"
            onClick={() => setMvTab('score')}
            className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-xs font-black uppercase transition ${
              mvTab === 'score'
                ? 'border-amber-400 bg-amber-500 text-slate-950'
                : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
            }`}
          >
            <Trophy className="h-4 w-4" />
            Pontos &amp; Derrotados ({defeatedVillainsList.length})
          </button>
        </div>
      </div>

      {showImportModal && (
        <div className="rounded-2xl border-2 border-sky-500 bg-slate-900 p-4 shadow-2xl">
          <h3 className="mb-2 text-sm font-black uppercase text-white">
            Colar Save JSON do Megaverse (Railway)
          </h3>
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            rows={6}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 font-mono text-xs text-slate-200"
          />
          {importError && (
            <p className="mt-1 text-xs text-red-400">{importError}</p>
          )}
          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowImportModal(false)}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleImportSave}
              className="rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-bold text-slate-950"
            >
              Aplicar Save
            </button>
          </div>
        </div>
      )}

      {/* TAB 1: JOGAR (Mapinha + Seção + Batalha + Setup Temático) */}
      {mvTab === 'play' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400">
              Região ativa: <strong className="text-white">{activeSection.name}</strong> (
              {isAvxSection ? 'Mapa Av/X' : 'Mapa Multiverse / Star Gate'})
            </span>
            <button
              type="button"
              onClick={() => setShowMiniMap((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/40 bg-indigo-950/50 px-3 py-1.5 text-xs font-bold text-indigo-200 hover:bg-indigo-900/60"
            >
              <MapIcon className="h-3.5 w-3.5" />
              {showMiniMap ? 'Ocultar Mapinha' : 'Mostrar Mapinha'}
              {showMiniMap ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {showMiniMap && (
            <div className="rounded-2xl border-2 border-indigo-500/40 bg-gradient-to-br from-indigo-950/50 via-slate-950 to-purple-950/40 p-4 shadow-xl">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {MEGAVERSE_SECTIONS.map((sec) => {
                  const doneCount = sec.villains.filter((v) =>
                    completedSet.has(v.id),
                  ).length;
                  const isSelected = sec.id === activeSection.id;
                  const isCenter =
                    sec.id === 'XMEN_CENTER' || sec.id === 'AVENGERS_CENTER';
                  const spanClass =
                    sec.gridPos.colSpan === 3 ? 'sm:col-span-3' : '';

                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => selectSection(sec.id)}
                      className={`relative flex flex-col justify-between rounded-xl border-2 p-2.5 text-left transition ${spanClass} ${
                        isSelected
                          ? 'border-amber-400 bg-amber-500/20 shadow-lg'
                          : isCenter
                            ? 'border-sky-500/40 bg-sky-950/40 hover:border-sky-400'
                            : 'border-indigo-500/30 bg-indigo-950/30 hover:border-indigo-400'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="truncate text-xs font-black uppercase text-white">
                          {sec.name}
                        </span>
                        {sec.hasPortal && <span className="text-xs">🌀</span>}
                      </div>
                      <div className="mt-1.5 flex items-center justify-between text-[10px]">
                        <span className="truncate text-slate-400">
                          {sec.villains.length} chefes
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 font-bold ${
                            doneCount === sec.villains.length
                              ? 'bg-emerald-500/30 text-emerald-300'
                              : 'bg-slate-900/80 text-amber-300'
                          }`}
                        >
                          {doneCount}/{sec.villains.length}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left: Villain Nodes in Active Section */}
            <div className="space-y-4 lg:col-span-7">
              <div
                className={`rounded-2xl border-2 bg-gradient-to-r p-4 shadow-lg ${activeSection.themeColor}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-black uppercase text-white">
                      {activeSection.name}
                    </h3>
                    <p className="text-xs text-slate-300">
                      {activeSection.subtitle}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {activeSection.connectedTo.map((targetId) => (
                      <button
                        key={targetId}
                        type="button"
                        onClick={() => selectSection(targetId)}
                        className="rounded-lg border border-amber-400/30 bg-slate-950/70 px-2 py-1 text-[10px] font-bold text-amber-300 hover:bg-slate-900"
                      >
                        🌀 {targetId}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mb-2">
                <MegaverseGraphBoard
                  graph={activeGraph}
                  save={save}
                  reachableIds={reachableIds}
                  selectedNodeId={selectedNode?.id}
                  onSelectVillainNode={(node) => {
                    const matched = activeSection.villains.find(
                      (v) => v.id === node.id,
                    );
                    if (matched) setSelectedNode(matched);
                  }}
                  onPayGate={handlePayGate}
                  onClaimHeroOrUnlock={handleClaimHeroOrUnlock}
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {activeSection.villains.map((node) => {
                  const done = completedSet.has(node.id);
                  const isSelected = selectedNode?.id === node.id;
                  const imgUrl = node.villainId
                    ? getCharacterImage(node.villainId)
                    : null;

                  return (
                    <div
                      key={node.id}
                      onClick={() => setSelectedNode(node)}
                      className={`cursor-pointer rounded-xl border-2 p-3 transition ${
                        isSelected
                          ? 'border-amber-400 bg-slate-900 shadow-lg'
                          : done
                            ? 'border-emerald-500/60 bg-emerald-950/20'
                            : 'border-red-600/50 bg-slate-950/80 hover:border-red-400'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {imgUrl ? (
                          <img
                            src={imgUrl}
                            alt={node.name}
                            className="h-12 w-12 shrink-0 rounded-lg border-2 border-red-500 object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border-2 border-red-500 bg-red-950 text-xs font-black text-white">
                            {node.name.slice(0, 2).toUpperCase()}
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-1">
                            <h4 className="truncate font-bold text-white">
                              {node.name}
                            </h4>
                            <span className="inline-flex shrink-0 items-center gap-0.5 rounded bg-amber-500/20 px-1.5 py-0.5 text-[11px] font-black text-amber-300">
                              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                              {node.stars}
                            </span>
                          </div>

                          {node.challenge && (
                            <div className="mt-1 inline-flex items-center gap-1 rounded bg-red-500/20 px-1.5 py-0.5 text-[10px] font-bold text-red-300">
                              <AlertTriangle className="h-3 w-3" />
                              {node.challenge}
                            </div>
                          )}

                          {node.villainId && getVillainBggStat(node.villainId) && (
                            <div className="mt-1 text-[10px] font-bold text-slate-400">
                              Diff {'★'.repeat(getVillainBggStat(node.villainId)!.difficulty)} • H:{getVillainBggStat(node.villainId)!.h} O:{getVillainBggStat(node.villainId)!.o}
                            </div>
                          )}

                          {node.rewards && node.rewards.length > 0 && (
                            <div className="mt-1.5 flex flex-wrap gap-1">
                              {node.rewards.map((r, i) => (
                                <span
                                  key={`${r}-${i}`}
                                  title={MEGAVERSE_TAG_META[r].label}
                                  className={`rounded border px-1 py-0.5 text-[10px] ${MEGAVERSE_TAG_META[r].color}`}
                                >
                                  {MEGAVERSE_TAG_META[r].icon}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Battle Logger + Thematic Setup */}
            <div className="space-y-4 lg:col-span-5">
              {selectedNode && (
                <div className="rounded-2xl border-2 border-red-500/40 bg-slate-900/90 p-4 shadow-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-black uppercase text-white">
                        Batalha: {selectedNode.name} ({selectedNode.stars} 🏆)
                      </h4>
                      {selectedNode.villainId && getVillainBggStat(selectedNode.villainId) && (
                        <p className="mt-0.5 text-[10px] font-black uppercase text-amber-300">
                          Dificuldade: {'★'.repeat(getVillainBggStat(selectedNode.villainId)!.difficulty)} • H:{getVillainBggStat(selectedNode.villainId)!.h} O:{getVillainBggStat(selectedNode.villainId)!.o}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleNodeCompleted(selectedNode.id)}
                      className={`rounded-lg px-2 py-1 text-[10px] font-bold ${
                        completedSet.has(selectedNode.id)
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {completedSet.has(selectedNode.id) ? 'Vencido ✓' : 'Pendente'}
                    </button>
                  </div>

                  <div>
                    <p className="mb-1.5 text-[11px] font-bold text-slate-300">
                      Selecione os Heróis da Batalha ({battleHeroKeys.length}/4) —
                      Regra v2.1: Vitória aplica <strong>2 rodadas</strong> de
                      cansaço; Derrota elimina os Heróis!
                    </p>
                    <div className="flex max-h-48 flex-wrap gap-1.5 overflow-y-auto">
                      {eligibleBattleHeroes.map(([key, h]) => {
                        const picked = battleHeroKeys.includes(key);
                        const exhausted = h.cooldown > 0;
                        const hs = getHeroBggStat(
                          key.toLowerCase().replace(/_/g, '-'),
                        );
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => toggleBattleHero(key)}
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-semibold transition ${
                              picked
                                ? 'border-sky-400 bg-sky-600 text-white'
                                : exhausted
                                  ? 'border-amber-500/40 bg-amber-950/30 text-amber-300'
                                  : 'border-slate-700 bg-slate-950 text-slate-200 hover:border-slate-600'
                            }`}
                          >
                            <span>{formatHeroKey(key)}</span>
                            <span className="rounded bg-slate-900/70 px-1 py-0.5 text-[9px] font-black text-amber-300">
                              {hs.tier}
                            </span>
                            {hs.build && (
                              <span className="text-[10px]" title={hs.build}>
                                {BUILD_BADGE_META[hs.build].icon}
                              </span>
                            )}
                            {exhausted && (
                              <span className="text-[10px]">
                                (⏳{h.cooldown})
                              </span>
                            )}
                            {h.crossover && <span className="text-[10px]">🌀</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={recordBattleVictory}
                      className="flex-1 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-black uppercase text-white hover:bg-emerald-500"
                    >
                      🏆 Registrar Vitória
                    </button>
                    <button
                      type="button"
                      onClick={recordBattleDefeat}
                      disabled={battleHeroKeys.length === 0}
                      className="flex-1 rounded-lg bg-rose-700 px-3 py-2 text-xs font-black uppercase text-white hover:bg-rose-600 disabled:opacity-40"
                    >
                      💀 Registrar Derrota
                    </button>
                  </div>
                </div>
              )}

              {selectedNode && matchedVillain && (
                <div className="rounded-2xl border-2 border-amber-500/40 bg-slate-900/90 p-4 shadow-xl space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-amber-400" />
                      <h4 className="text-sm font-black uppercase text-white">
                        6 Locais &amp; Pool Temático
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => setRollSeed((s) => s + 1)}
                      className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-2.5 py-1 text-xs font-black text-slate-950 hover:bg-amber-400"
                    >
                      <Dices className="h-3.5 w-3.5" />
                      Re-rolar
                    </button>
                  </div>
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    {nodeLocations.map(({ location }) => (
                      <div
                        key={location.id}
                        className="rounded-lg border border-slate-800 bg-slate-950/70 px-2.5 py-1.5 text-xs font-semibold text-slate-200"
                      >
                        {location.name}
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-slate-800 pt-3 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-black uppercase text-sky-300">
                        <span>Time Sugerido ({eligibleBattleHeroes.length} disp.):</span>
                        <select
                          value={mvTeamSize}
                          onChange={(e) => setMvTeamSize(Number(e.target.value))}
                          className="rounded border border-slate-700 bg-slate-950 px-1.5 py-0.5 text-[11px] text-white"
                        >
                          {[2, 3, 4].map((n) => (
                            <option key={n} value={n}>
                              {n}P
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setMvTeamSeed((s) => s + 1)}
                          className="inline-flex items-center gap-1 rounded bg-sky-500 px-2 py-0.5 text-[10px] font-black text-slate-950 hover:bg-sky-400"
                        >
                          <Dices className="h-3 w-3" />
                          Sugerir Outro
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const suggestedNorms = mvSuggestedTeam.map((h) =>
                              h.id.replace(/[^a-z0-9]/g, ''),
                            );
                            const matchedKeys = eligibleBattleHeroes
                              .filter(([key]) => {
                                const normKey = key
                                  .toLowerCase()
                                  .replace(/[^a-z0-9]/g, '');
                                return suggestedNorms.some(
                                  (sn) =>
                                    sn === normKey ||
                                    sn.includes(normKey) ||
                                    normKey.includes(sn),
                                );
                              })
                              .map(([key]) => key)
                              .slice(0, mvTeamSize);
                            if (matchedKeys.length > 0) {
                              setBattleHeroKeys(matchedKeys);
                            }
                          }}
                          className="rounded border border-sky-400/40 bg-sky-950 px-2 py-0.5 text-[10px] font-bold text-sky-200 hover:bg-sky-900"
                        >
                          Aplicar Time
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {mvSuggestedTeam.map((h) => {
                        const hs = getHeroBggStat(h.id);
                        return (
                          <span
                            key={h.id}
                            className="rounded border border-sky-400/50 bg-sky-950/50 px-2 py-0.5 text-[11px] font-bold text-white"
                          >
                            {h.name} ({hs.tier})
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-t border-slate-800 pt-2">
                    {nodeHeroes.map(({ hero }) => {
                      const hs = getHeroBggStat(hero.id);
                      return (
                        <span
                          key={hero.id}
                          className="rounded-lg border border-sky-500/30 bg-sky-950/30 px-2 py-0.5 text-[11px] font-semibold text-sky-200"
                        >
                          {hero.name} • Tier {hs.tier} •{' '}
                          {hs.build && BUILD_BADGE_META[hs.build].icon}{' '}
                          {hs.build}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: GASTAR & UNLOCK */}
      {mvTab === 'spend' && (
        <div className="space-y-5">
          {/* Ready to Spend Now (Unlocked & Affordable) */}
          <div className="rounded-2xl border-2 border-amber-400/50 bg-gradient-to-r from-amber-950/40 via-slate-900 to-indigo-950/40 p-4 shadow-lg space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-black uppercase text-amber-300">
                🔓 Pronto para Gastar Agora (Destravado &amp; Disponível)
              </h3>
              <span className="text-xs text-slate-300">
                {readyGates.length} gates abertos para pagar •{' '}
                {save.specialRewards.PORTAL ?? 0} Portais 🌀 •{' '}
                {save.specialRewards.RECOVER ?? 0} Recover ❤️
              </span>
            </div>

            {/* Current unspent tags summary */}
            <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs">
              <span className="font-black uppercase text-slate-400">
                Itens disponíveis (não gastos):
              </span>
              {displayedTags.filter((t) => (save.tags[t] ?? 0) > 0).length === 0 ? (
                <span className="text-slate-500">Nenhum item disponível no momento</span>
              ) : (
                displayedTags
                  .filter((t) => (save.tags[t] ?? 0) > 0)
                  .map((tag) => {
                    const meta = MEGAVERSE_TAG_META[tag];
                    return (
                      <span
                        key={tag}
                        className={`rounded-lg border px-2 py-0.5 text-[11px] font-bold ${meta.color}`}
                      >
                        {meta.icon} {meta.label}: {save.tags[tag]}
                      </span>
                    );
                  })
              )}
            </div>

            {readyGates.length === 0 &&
            readyGraphUnlocks.length === 0 &&
            lockedReachableGates.length === 0 &&
            (save.specialRewards.PORTAL ?? 0) === 0 &&
            (save.specialRewards.RECOVER ?? 0) === 0 ? (
              <p className="text-xs text-slate-400">
                Nenhum gasto ou desbloqueio pendente nos caminhos abertos.
                Derrote vilões ou interaja com o grafo para liberar novos nós!
              </p>
            ) : (
              <div className="space-y-3">
                {readyGates.length > 0 && (
                  <div>
                    <p className="mb-1.5 text-[11px] font-bold uppercase text-amber-300">
                      Desbloquear Gastando Itens (Disponíveis com seu saldo atual):
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {readyGates.map(
                        ({ sectionName, graph, node, targetLabel, costLabel }) => (
                          <button
                            key={node.id}
                            type="button"
                            onClick={() => handlePayGate(node, graph)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-500 px-3 py-1.5 text-xs font-black text-slate-950 shadow transition hover:bg-amber-400"
                          >
                            <span>🔓 {sectionName}:</span>
                            <span>{targetLabel}</span>
                            {costLabel && (
                              <span className="rounded bg-slate-950/20 px-1.5 py-0.5 text-[10px]">
                                (-{costLabel})
                              </span>
                            )}
                          </button>
                        ),
                      )}
                    </div>
                  </div>
                )}

                {readyGraphUnlocks.length > 0 && (
                  <div>
                    <p className="mb-1.5 text-[11px] font-bold uppercase text-sky-300">
                      Desbloqueios Gratuitos Alcançáveis no Grafo ({readyGraphUnlocks.length}):
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {readyGraphUnlocks.map(({ sectionName, node }) => (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => handleClaimHeroOrUnlock(node)}
                          className="rounded-lg border border-sky-400/50 bg-sky-950/40 px-2.5 py-1 text-xs font-bold text-sky-200 hover:bg-sky-900/60"
                        >
                          + {sectionName}: {node.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {lockedReachableGates.length > 0 && (
                  <div>
                    <p className="mb-1.5 text-[11px] font-bold uppercase text-slate-400">
                      Alcançáveis no Grafo (aguardando mais itens):
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {lockedReachableGates.map(
                        ({ sectionName, node, targetLabel, costLabel }) => (
                          <span
                            key={node.id}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950/60 px-2.5 py-1 text-[11px] font-semibold text-slate-400"
                          >
                            🔒 {sectionName}: {targetLabel} (requer {costLabel})
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                )}

                {(save.specialRewards.PORTAL ?? 0) > 0 && (
                  <div>
                    <p className="mb-1.5 text-[11px] font-bold uppercase text-indigo-300">
                      Gastar 1 🌀 Portal (liberar Herói para Av/X + Multiverse):
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {heroEntries
                        .filter(([, h]) => !h.dead && !h.crossover)
                        .map(([key, h]) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => spendPortalOnHero(key)}
                            className="rounded-lg border border-indigo-400/50 bg-indigo-950/60 px-2.5 py-1 text-xs font-bold text-indigo-200 hover:bg-indigo-900"
                          >
                            🌀 {formatHeroKey(key)} ({h.area})
                          </button>
                        ))}
                    </div>
                  </div>
                )}

                {(save.specialRewards.RECOVER ?? 0) > 0 && deadCount > 0 && (
                  <div>
                    <p className="mb-1.5 text-[11px] font-bold uppercase text-rose-300">
                      Gastar 1 ❤️ Recover (reviver Herói morto):
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {heroEntries
                        .filter(([, h]) => h.dead)
                        .map(([key]) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => {
                              adjustSpecialReward('RECOVER', -1);
                              toggleHeroDead(key);
                            }}
                            className="rounded-lg border border-rose-400/50 bg-rose-950/60 px-2.5 py-1 text-xs font-bold text-rose-200 hover:bg-rose-900"
                          >
                            ❤️ Reviver {formatHeroKey(key)}
                          </button>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Manual Inventory Override (Collapsed by default — most updates happen via Graph / Victory) */}
          <details className="rounded-2xl border-2 border-slate-800 bg-slate-900/70 p-4">
            <summary className="cursor-pointer text-xs font-black uppercase tracking-wide text-slate-300 hover:text-white">
              ⚙️ Ajuste Manual de Inventário (opcional — itens já atualizam automaticamente via Grafo / Vitória)
            </summary>
            <div className="mt-4 space-y-4">
              {/* Tags (Mobile-friendly - / + steppers) */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-3">
                <h3 className="text-sm font-black uppercase text-white">
                  Itens / Tags (use − / + no celular ou desktop)
                </h3>
                <div className="flex flex-wrap gap-2">
              {displayedTags.map((tag) => {
                const meta = MEGAVERSE_TAG_META[tag];
                const count = save.tags[tag] ?? 0;
                return (
                  <div
                    key={tag}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-bold ${meta.color}`}
                  >
                    <button
                      type="button"
                      onClick={() => adjustTag(tag, -1)}
                      aria-label={`Diminuir ${meta.label}`}
                      className="rounded bg-slate-950/60 px-1.5 py-0.5 text-xs font-black hover:bg-slate-950"
                    >
                      −
                    </button>
                    <span>
                      {meta.icon} {meta.label}: {count}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustTag(tag, 1)}
                      aria-label={`Aumentar ${meta.label}`}
                      className="rounded bg-slate-950/60 px-1.5 py-0.5 text-xs font-black hover:bg-slate-950"
                    >
                      +
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bonus Action Tokens & Special Rewards & Infinity Stones */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border-2 border-slate-800 bg-slate-900/80 p-4 space-y-3">
              <h3 className="text-sm font-black uppercase text-white">
                Bonus Action Tokens (máx. 2 por batalha)
              </h3>
              <div className="flex flex-wrap gap-2">
                {(['MOVE', 'FIGHT', 'HEROIC', 'WILD'] as const).map((tk) => (
                  <div
                    key={tk}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-950/30 px-2.5 py-1 text-xs font-bold text-emerald-200"
                  >
                    <button
                      type="button"
                      onClick={() => adjustActionToken(tk, -1)}
                      className="rounded bg-slate-950/60 px-1.5 py-0.5 font-black"
                    >
                      −
                    </button>
                    <span>
                      {tk}: {save.actionTokens[tk] ?? 0}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustActionToken(tk, 1)}
                      className="rounded bg-slate-950/60 px-1.5 py-0.5 font-black"
                    >
                      +
                    </button>
                  </div>
                ))}
              </div>

              <h3 className="pt-2 text-sm font-black uppercase text-white">
                Recompensas Especiais &amp; Portais
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'PORTAL', label: '🌀 Portal' },
                  { key: 'DANGER_ROOM', label: '🏋️ Danger Room' },
                  { key: 'CAMP_HAMMOND', label: '🎖️ Camp Hammond' },
                  { key: 'MKRAAN_CRYSTAL', label: "🔮 M'Kraan" },
                  { key: 'RECOVER', label: '❤️ Recover' },
                  { key: 'RECOVER_F4', label: '4️⃣ Recover F4' },
                ].map(({ key, label }) => (
                  <div
                    key={key}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-950/30 px-2.5 py-1 text-xs font-bold text-amber-200"
                  >
                    <button
                      type="button"
                      onClick={() => adjustSpecialReward(key, -1)}
                      className="rounded bg-slate-950/60 px-1.5 py-0.5 font-black"
                    >
                      −
                    </button>
                    <span>
                      {label}: {save.specialRewards[key] ?? 0}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustSpecialReward(key, 1)}
                      className="rounded bg-slate-950/60 px-1.5 py-0.5 font-black"
                    >
                      +
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border-2 border-slate-800 bg-slate-900/80 p-4 space-y-3">
              <h3 className="text-sm font-black uppercase text-white">
                Joias do Infinito ({save.infinityStones.length}/6)
              </h3>
              <div className="flex flex-wrap gap-2">
                {['POWER', 'SPACE', 'TIME', 'SOUL', 'REALITY', 'MIND'].map(
                  (stone) => {
                    const active = save.infinityStones.includes(stone);
                    return (
                      <button
                        key={stone}
                        type="button"
                        onClick={() => toggleInfinityStone(stone)}
                        className={`rounded-xl border px-3 py-1.5 text-xs font-black uppercase ${
                          active
                            ? 'border-purple-400 bg-purple-600 text-white'
                            : 'border-slate-700 bg-slate-950 text-slate-400'
                        }`}
                      >
                        💎 {stone}
                      </button>
                    );
                  },
                )}
              </div>
            </div>
            </div>
          </div>
          </details>

          {/* Section Unlocks */}
          <div className="rounded-2xl border-2 border-slate-800 bg-slate-900/80 p-4 space-y-3">
            <h3 className="text-sm font-black uppercase text-white">
              Desbloqueios de {activeSection.name} (Times, Pets &amp; Equipamentos)
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {activeSection.unlocks.map((u) => {
                const unlocked = save.misc.includes(u);
                return (
                  <button
                    key={u}
                    type="button"
                    onClick={() => toggleUnlockItem(u)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                      unlocked
                        ? 'border-emerald-500/60 bg-emerald-950/40 text-emerald-200'
                        : 'border-slate-700 bg-slate-950 text-slate-300'
                    }`}
                  >
                    {unlocked && (
                      <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                    )}
                    {u}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: HERÓIS (CANSAÇO & MORTOS) */}
      {mvTab === 'heroes' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-slate-800 bg-slate-900/80 p-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-sky-400" />
              <span className="text-sm font-black uppercase text-white">
                Roster do Megaverse ({heroEntries.length} desbloqueados)
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'Todos' },
                  { id: 'ready', label: 'Disponíveis' },
                  { id: 'cooldown', label: `Exaustos (${exhaustedCount})` },
                  { id: 'dead', label: `Mortos (${deadCount})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setHeroFilter(f.id)}
                  className={`rounded-lg px-3 py-1 text-xs font-bold ${
                    heroFilter === f.id
                      ? 'bg-sky-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredHeroes.map(([key, h]) => (
              <div
                key={key}
                className={`rounded-xl border-2 p-3.5 ${
                  h.dead
                    ? 'border-rose-600/50 bg-rose-950/20'
                    : h.cooldown > 0
                      ? 'border-amber-500/50 bg-amber-950/20'
                      : 'border-emerald-500/40 bg-slate-900/80'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-bold text-white">
                      {formatHeroKey(key)}
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      Área: {h.crossover ? 'Crossover (Ambas) 🌀' : h.area}
                    </p>
                  </div>
                  <span
                    className={`rounded px-2 py-0.5 text-[10px] font-black uppercase ${
                      h.dead
                        ? 'bg-rose-600 text-white'
                        : h.cooldown > 0
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-emerald-600 text-white'
                    }`}
                  >
                    {h.dead
                      ? 'Morto 💀'
                      : h.cooldown > 0
                        ? `Exausto (${h.cooldown})`
                        : 'Pronto'}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-2">
                  {!h.dead && (
                    <button
                      type="button"
                      onClick={() =>
                        setHeroCooldown(key, h.cooldown > 0 ? h.cooldown - 1 : 2)
                      }
                      className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-1 text-[10px] font-bold text-amber-300 hover:bg-slate-700"
                    >
                      <Clock className="h-3 w-3" />
                      {h.cooldown > 0 ? 'Descansar -1' : 'Exaurir (2)'}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleHeroDead(key)}
                    className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-1 text-[10px] font-bold text-rose-300 hover:bg-slate-700"
                  >
                    {h.dead ? (
                      <>
                        <Heart className="h-3 w-3 text-emerald-400" /> Reviver
                      </>
                    ) : (
                      <>
                        <Skull className="h-3 w-3" /> Morreu
                      </>
                    )}
                  </button>

                  {!h.crossover && !h.dead && (
                    <button
                      type="button"
                      disabled={(save.specialRewards.PORTAL ?? 0) <= 0}
                      onClick={() => spendPortalOnHero(key)}
                      className="inline-flex items-center gap-1 rounded bg-indigo-950 px-2 py-1 text-[10px] font-bold text-indigo-200 hover:bg-indigo-900 disabled:opacity-40"
                    >
                      🌀 Usar Portal
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: PONTOS & VILÕES DERROTADOS */}
      {mvTab === 'score' && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border-2 border-amber-500/40 bg-amber-950/20 p-4 text-center">
              <p className="text-xs font-black uppercase text-amber-300">
                Victory Points Totais
              </p>
              <p className="mt-1 text-3xl font-black text-white">
                {totalStarsEarned} 🏆
              </p>
            </div>
            <div className="rounded-2xl border-2 border-emerald-500/40 bg-emerald-950/20 p-4 text-center">
              <p className="text-xs font-black uppercase text-emerald-300">
                Vilões Derrotados
              </p>
              <p className="mt-1 text-3xl font-black text-white">
                {defeatedVillainsList.length} / {totalVillainNodes}
              </p>
            </div>
            <div className="rounded-2xl border-2 border-sky-500/40 bg-sky-950/20 p-4 text-center">
              <p className="text-xs font-black uppercase text-sky-300">
                Desbloqueios &amp; Joias
              </p>
              <p className="mt-1 text-3xl font-black text-white">
                {save.misc.length} / 💎 {save.infinityStones.length}/6
              </p>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-slate-800 bg-slate-900/80 p-5">
            <h3 className="mb-3 text-sm font-black uppercase text-white">
              Lista de Vilões Derrotados
            </h3>
            {defeatedVillainsList.length === 0 ? (
              <p className="text-xs text-slate-400">
                Nenhum vilão derrotado ainda. Registre vitórias na aba{' '}
                <strong>Jogar</strong>!
              </p>
            ) : (
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {defeatedVillainsList.map(({ sectionName, node }) => (
                  <div
                    key={node.id}
                    className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-950/20 px-3 py-2 text-xs"
                  >
                    <div>
                      <p className="font-bold text-white">{node.name}</p>
                      <p className="text-[10px] text-slate-400">{sectionName}</p>
                    </div>
                    <span className="font-black text-amber-300">
                      +{node.stars} 🏆
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
