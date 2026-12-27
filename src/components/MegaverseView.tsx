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
} from 'lucide-react';
import {
  DEFAULT_MEGAVERSE_SAVE,
  MEGAVERSE_SECTIONS,
  MEGAVERSE_TAG_META,
  MegaverseSave,
  MegaverseTagKey,
  MegaverseVillainNode,
} from '../data/megaverse';
import { LOCATIONS } from '../data/locations';
import { HEROES } from '../data/heroes';
import { VILLAINS } from '../data/villains';
import { getCharacterImage } from '../utils/imageHelper';
import { suggestHeroPool, suggestLocations } from '../utils/thematicEngine';

interface MegaverseViewProps {
  ownedExpansionIds: Set<string>;
}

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

export function MegaverseView({ ownedExpansionIds }: MegaverseViewProps) {
  const [save, setSave] = useState<MegaverseSave>(loadSave);
  const [selectedSectionId, setSelectedSectionId] = useState('JOURNEY');
  const [selectedNode, setSelectedNode] =
    useState<MegaverseVillainNode | null>(
      () =>
        MEGAVERSE_SECTIONS.find((s) => s.id === 'JOURNEY')?.villains[0] ?? null,
    );
  const [showMiniMap, setShowMiniMap] = useState(true);
  const [showImportModal, setShowImportModal] = useState(false);
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState('');
  const [rollSeed, setRollSeed] = useState(0);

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

  const completedSet = useMemo(
    () => new Set(save.completedBtns),
    [save.completedBtns],
  );

  const totalStarsEarned = useMemo(() => {
    let total = 0;
    for (const sec of MEGAVERSE_SECTIONS) {
      for (const v of sec.villains) {
        if (completedSet.has(v.id)) total += v.stars;
      }
    }
    return total;
  }, [completedSet]);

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

  function selectSection(id: string) {
    setSelectedSectionId(id);
    const sec = MEGAVERSE_SECTIONS.find((s) => s.id === id);
    setSelectedNode(sec?.villains[0] ?? null);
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

  return (
    <div className="space-y-5">
      {/* Top Bar: Stats + Railway Save Import/Export */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-indigo-500/50 bg-gradient-to-r from-indigo-950/70 via-slate-900 to-purple-950/60 p-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-slate-950 shadow">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-black uppercase text-white">
              Megaverse — Mapa &amp; Tracker
            </h2>
            <p className="text-xs text-slate-300">
              <strong className="text-amber-300">{totalStarsEarned} ★</strong> •{' '}
              {save.completedBtns.length} batalhas vencidas • Portais:{' '}
              <strong className="text-orange-300">
                🌀 {save.specialRewards.PORTAL ?? 0}
              </strong>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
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

      {/* Megaverse Tags Inventory Bar (clickable +1 / right-click or -1) */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/80 p-3">
        <span className="mr-1 text-[10px] font-black uppercase tracking-wider text-slate-400">
          Ícones/Tags:
        </span>
        {displayedTags.map((tag) => {
          const meta = MEGAVERSE_TAG_META[tag];
          const count = save.tags[tag] ?? 0;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => adjustTag(tag, 1)}
              onContextMenu={(e) => {
                e.preventDefault();
                adjustTag(tag, -1);
              }}
              title={`${meta.label}: clique para +1, botão direito para -1`}
              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs font-bold transition hover:brightness-125 ${meta.color}`}
            >
              <span>{meta.icon}</span>
              <span>{count}</span>
            </button>
          );
        })}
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

      {/* Visual 2D Megaverse Mini-Map */}
      {showMiniMap && (
        <div className="rounded-2xl border-2 border-indigo-500/40 bg-gradient-to-br from-indigo-950/50 via-slate-950 to-purple-950/40 p-4 shadow-xl">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-black uppercase tracking-wider text-indigo-300">
              Mapinha do Multiverso (clique em uma região)
            </span>
            <span className="text-slate-400">
              🌀 Portais ligam as regiões periféricas ao centro
            </span>
          </div>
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
                  style={{
                    gridColumnStart: undefined,
                  }}
                  className={`relative flex flex-col justify-between rounded-xl border-2 p-2.5 text-left transition ${spanClass} ${
                    isSelected
                      ? 'border-amber-400 bg-amber-500/20 shadow-lg shadow-amber-500/10'
                      : isCenter
                        ? 'border-sky-500/40 bg-sky-950/40 hover:border-sky-400'
                        : 'border-indigo-500/30 bg-indigo-950/30 hover:border-indigo-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate text-xs font-black uppercase text-white">
                      {sec.name}
                    </span>
                    {sec.hasPortal && (
                      <span
                        title="Portal"
                        className="shrink-0 text-xs"
                      >
                        🌀
                      </span>
                    )}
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

      {/* Active Section Visual Board + Thematic Helper */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Visual Board of the Section */}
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
                  {activeSection.subtitle} • Conexões:{' '}
                  {activeSection.connectedTo.join(', ')}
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
                    🌀 Ir para {targetId}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Connected Villain Nodes */}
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
                  className={`relative cursor-pointer rounded-xl border-2 p-3 transition ${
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

                  <div className="mt-2.5 flex justify-end border-t border-slate-800/80 pt-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleNodeCompleted(node.id);
                      }}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                        done
                          ? 'bg-emerald-600 text-white'
                          : 'border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {done ? 'Vencido' : 'Marcar Vitória'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Unlocks in this Section (Clickable) */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
            <h4 className="text-xs font-black uppercase text-slate-400">
              Desbloqueios nesta Seção (clique para marcar desbloqueado)
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {activeSection.unlocks.map((u) => {
                const unlocked = save.misc.includes(u);
                return (
                  <button
                    key={u}
                    type="button"
                    onClick={() => toggleUnlockItem(u)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      unlocked
                        ? 'border-emerald-500/60 bg-emerald-950/40 text-emerald-200'
                        : 'border-slate-700 bg-slate-950/80 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {unlocked && <CheckCircle2 className="h-3 w-3 text-emerald-400" />}
                    {u}
                  </button>
                );
              })}
            </div>

            <div className="border-t border-slate-800 pt-3">
              <p className="mb-2 text-[11px] font-black uppercase text-purple-300">
                Joias do Infinito &amp; Recompensas Especiais
              </p>
              <div className="flex flex-wrap gap-1.5">
                {['POWER', 'SPACE', 'TIME', 'SOUL', 'REALITY', 'MIND'].map(
                  (stone) => {
                    const active = save.infinityStones.includes(stone);
                    return (
                      <button
                        key={stone}
                        type="button"
                        onClick={() => toggleInfinityStone(stone)}
                        className={`rounded-lg border px-2 py-1 text-[10px] font-black uppercase transition ${
                          active
                            ? 'border-purple-400 bg-purple-600 text-white'
                            : 'border-slate-700 bg-slate-950 text-slate-400 hover:border-slate-600'
                        }`}
                      >
                        💎 {stone}
                      </button>
                    );
                  },
                )}
                {[
                  { key: 'PORTAL', label: '🌀 Portal' },
                  { key: 'DANGER_ROOM', label: '🏋️ Danger Room' },
                  { key: 'CAMP_HAMMOND', label: '🎖️ Camp Hammond' },
                  { key: 'MKRAAN_CRYSTAL', label: "🔮 M'Kraan" },
                ].map(({ key, label }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => adjustSpecialReward(key, 1)}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      adjustSpecialReward(key, -1);
                    }}
                    title="Clique para +1, botão direito para -1"
                    className="rounded-lg border border-amber-500/30 bg-amber-950/30 px-2 py-1 text-[10px] font-bold text-amber-200 hover:brightness-125"
                  >
                    {label}: {save.specialRewards[key] ?? 0}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Integrated Thematic Setup for Selected Node */}
        <div className="lg:col-span-5">
          {selectedNode && matchedVillain ? (
            <div className="sticky top-4 rounded-2xl border-2 border-amber-500/40 bg-slate-900/90 p-5 shadow-xl space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-amber-400" />
                  <h4 className="font-black uppercase text-white">
                    Setup: {selectedNode.name}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setRollSeed((s) => s + 1)}
                  className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-2.5 py-1.5 text-xs font-black text-slate-950 hover:bg-amber-400"
                >
                  <Dices className="h-3.5 w-3.5" />
                  Re-rolar
                </button>
              </div>

              <div>
                <p className="mb-1.5 text-[11px] font-black uppercase text-amber-300">
                  6 Locais Temáticos
                </p>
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
              </div>

              <div className="border-t border-slate-800 pt-3">
                <p className="mb-1.5 text-[11px] font-black uppercase text-sky-400">
                  Pool de Heróis Temáticos
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {nodeHeroes.map(({ hero }) => (
                    <span
                      key={hero.id}
                      className="rounded-lg border border-sky-500/30 bg-sky-950/30 px-2.5 py-1 text-xs font-semibold text-sky-200"
                    >
                      {hero.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-center text-xs text-slate-400">
              Clique em um vilão à esquerda para gerar os 6 Locais Temáticos e
              o Pool de Heróis.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
