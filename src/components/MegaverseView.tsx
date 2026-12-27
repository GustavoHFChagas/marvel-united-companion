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
} from 'lucide-react';
import {
  DEFAULT_MEGAVERSE_SAVE,
  MEGAVERSE_SECTIONS,
  MegaverseSave,
  MegaverseVillainNode,
} from '../data/megaverse';
import { LOCATIONS } from '../data/locations';
import { HEROES } from '../data/heroes';
import { VILLAINS } from '../data/villains';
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
  const [selectedSectionId, setSelectedSectionId] = useState(
    MEGAVERSE_SECTIONS[0].id,
  );
  const [selectedNode, setSelectedNode] =
    useState<MegaverseVillainNode | null>(
      MEGAVERSE_SECTIONS[0].villains[0] ?? null,
    );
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

  return (
    <div className="space-y-6">
      {/* Top Bar: Stats + Railway Save Import/Export */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-indigo-500/40 bg-slate-900/90 p-4 shadow-xl">
        <div className="flex items-center gap-3">
          <MapIcon className="h-6 w-6 text-indigo-400" />
          <div>
            <h2 className="text-lg font-black uppercase text-white">
              Megaverse Tracker (Por Seções)
            </h2>
            <p className="text-xs text-slate-400">
              {save.completedBtns.length} batalhas vencidas • {totalStarsEarned}{' '}
              estrelas • Portais disponíveis: {save.specialRewards.PORTAL ?? 0}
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
            Importar Save (Railway)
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

      {showImportModal && (
        <div className="rounded-2xl border-2 border-sky-500 bg-slate-900 p-4 shadow-2xl">
          <h3 className="mb-2 text-sm font-black uppercase text-white">
            Colar Save JSON do Megaverse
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

      {/* Section Selector + Active Section View */}
      <div className="grid gap-6 lg:grid-cols-12">
        <aside className="space-y-2 lg:col-span-4">
          <div className="rounded-2xl border-2 border-slate-800 bg-slate-900/80 p-4">
            <h3 className="mb-3 text-sm font-black uppercase tracking-wide text-white">
              Seções do Mapa ({MEGAVERSE_SECTIONS.length})
            </h3>
            <div className="max-h-[600px] space-y-1.5 overflow-y-auto pr-1">
              {MEGAVERSE_SECTIONS.map((sec) => {
                const doneCount = sec.villains.filter((v) =>
                  completedSet.has(v.id),
                ).length;
                const active = sec.id === activeSection.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => {
                      setSelectedSectionId(sec.id);
                      setSelectedNode(sec.villains[0] ?? null);
                    }}
                    className={`w-full rounded-xl border-2 px-3 py-2 text-left transition ${
                      active
                        ? 'border-indigo-400 bg-indigo-950/50 text-white'
                        : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold">{sec.name}</span>
                      <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                        {doneCount}/{sec.villains.length}
                      </span>
                    </div>
                    <p className="truncate text-[11px] text-slate-400">
                      {sec.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        <div className="space-y-6 lg:col-span-8">
          {/* Active Section Card */}
          <div
            className={`rounded-2xl border-2 bg-gradient-to-r p-5 shadow-xl ${activeSection.themeColor}`}
          >
            <h3 className="text-2xl font-black uppercase text-white">
              {activeSection.name}
            </h3>
            <p className="text-sm text-slate-300">{activeSection.subtitle}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {activeSection.unlocks.map((u) => (
                <span
                  key={u}
                  className="rounded-full border border-slate-700 bg-slate-950/70 px-2.5 py-0.5 text-[11px] font-medium text-slate-200"
                >
                  {u}
                </span>
              ))}
            </div>
          </div>

          {/* Section Villain Nodes */}
          <div className="grid gap-3 sm:grid-cols-2">
            {activeSection.villains.map((node) => {
              const done = completedSet.has(node.id);
              const isSelected = selectedNode?.id === node.id;
              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`cursor-pointer rounded-xl border-2 p-3.5 transition ${
                    isSelected
                      ? 'border-amber-400 bg-slate-900'
                      : done
                        ? 'border-emerald-500/40 bg-emerald-950/20'
                        : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-white">{node.name}</h4>
                      <div className="mt-1 flex items-center gap-2 text-xs text-amber-300">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {node.stars}
                        </span>
                        {node.challenge && (
                          <span className="rounded bg-red-500/20 px-1.5 py-0.5 text-[10px] font-bold text-red-300">
                            {node.challenge}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleNodeCompleted(node.id);
                      }}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                        done
                          ? 'bg-emerald-600 text-white'
                          : 'border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {done ? 'Vencido' : 'Marcar'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Integrated Thematic Setup for Selected Megaverse Node */}
          {selectedNode && matchedVillain && (
            <div className="rounded-2xl border-2 border-amber-500/30 bg-slate-900/80 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-amber-400" />
                  <h4 className="font-black uppercase text-white">
                    Setup Temático para {selectedNode.name}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setRollSeed((s) => s + 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-black text-slate-950 hover:bg-amber-400"
                >
                  <Dices className="h-3.5 w-3.5" />
                  Re-rolar Locais
                </button>
              </div>

              <div className="grid gap-2 sm:grid-cols-3">
                {nodeLocations.map(({ location }) => (
                  <div
                    key={location.id}
                    className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs font-semibold text-slate-200"
                  >
                    {location.name}
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-800 pt-3">
                <p className="mb-2 text-xs font-black uppercase text-sky-400">
                  Pool de Heróis Sugeridos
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
          )}
        </div>
      </div>
    </div>
  );
}
