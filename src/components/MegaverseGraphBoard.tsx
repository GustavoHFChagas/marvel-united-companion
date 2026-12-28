import { useState } from 'react';
import {
  Lock,
  CheckCircle2,
  Trophy,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from 'lucide-react';
import {
  MEGAVERSE_TAG_META,
  MegaverseSave,
  MegaverseTagKey,
} from '../data/megaverse';
import { GraphNode, SectionGraph } from '../data/megaverseGraph';
import { canAffordGate } from '../utils/megaverseEngine';
import { getCharacterImage } from '../utils/imageHelper';

interface MegaverseGraphBoardProps {
  graph: SectionGraph;
  save: MegaverseSave;
  reachableIds: Set<string>;
  selectedNodeId?: string;
  onSelectVillainNode: (node: GraphNode) => void;
  onPayGate: (node: GraphNode) => void;
  onClaimHeroOrUnlock: (node: GraphNode) => void;
}

function resolveNodeImage(node: GraphNode): string | null {
  if (node.villainId) {
    const img = getCharacterImage(node.villainId);
    if (img) return img;
  }
  const heroKey = node.autoReward?.heroKeys?.[0]?.key;
  if (heroKey) {
    const slug = heroKey.toLowerCase().replace(/_/g, '-');
    const img = getCharacterImage(slug);
    if (img) return img;
  }
  const labelSlug = node.label
    .toLowerCase()
    .replace(/^\+\s*/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return getCharacterImage(labelSlug);
}

export function MegaverseGraphBoard({
  graph,
  save,
  reachableIds,
  selectedNodeId,
  onSelectVillainNode,
  onPayGate,
  onClaimHeroOrUnlock,
}: MegaverseGraphBoardProps) {
  const [zoom, setZoom] = useState(1);
  const completedSet = new Set(save.completedBtns);
  const nodeMap = new Map(graph.nodes.map((n) => [n.id, n]));

  const payableGatesCount = graph.nodes.filter(
    (n) =>
      n.type === 'gate' &&
      reachableIds.has(n.id) &&
      !completedSet.has(n.id) &&
      canAffordGate(n, save),
  ).length;

  return (
    <div className="space-y-2">
      {/* Graph Toolbar: Zoom + Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-500/30 bg-slate-950/80 px-3 py-1.5 text-[11px]">
        <div className="flex flex-wrap items-center gap-2 text-slate-300">
          <span className="font-black uppercase text-indigo-300">
            🗺️ Mapa Interativo
          </span>
          {payableGatesCount > 0 && (
            <span className="rounded-full bg-amber-500/20 px-2 py-0.5 font-black text-amber-300">
              🔓 {payableGatesCount} gate{payableGatesCount > 1 ? 's' : ''} pagável
              {payableGatesCount > 1 ? 'is' : ''}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
            title="Diminuir zoom"
            className="rounded border border-slate-700 bg-slate-900 p-1 text-slate-200 hover:bg-slate-800"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[42px] text-center font-bold text-slate-300">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
            title="Aumentar zoom"
            className="rounded border border-slate-700 bg-slate-900 p-1 text-slate-200 hover:bg-slate-800"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          {zoom !== 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              title="Resetar zoom"
              className="rounded border border-slate-700 bg-slate-900 p-1 text-slate-300 hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Cosmic Board */}
      <div className="overflow-auto rounded-2xl border-2 border-indigo-400/50 shadow-2xl">
        <div
          style={{
            width: `${Math.round(820 * zoom)}px`,
            height: `${Math.round(540 * zoom)}px`,
            background:
              'radial-gradient(circle at 50% 45%, #5b21b6 0%, #3b0764 42%, #1e1b4b 78%, #0f172a 100%)',
          }}
          className="relative min-w-full select-none overflow-hidden"
        >
          {/* Cosmic Starfield & Subtle Grid */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
          >
            <defs>
              <pattern
                id="mv-stars"
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="1.5" cy="2" r="0.16" fill="#e0e7ff" />
                <circle cx="6.8" cy="4.5" r="0.22" fill="#c4b5fd" />
                <circle cx="4.2" cy="8.1" r="0.14" fill="#93c5fd" />
                <circle cx="8.9" cy="7.3" r="0.18" fill="#fde68a" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#mv-stars)" />
          </svg>

          {/* Circuit Paths (Edges) */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {graph.edges.map(([aId, bId]) => {
              const a = nodeMap.get(aId);
              const b = nodeMap.get(bId);
              if (!a || !b) return null;
              const bothReachable =
                reachableIds.has(aId) && reachableIds.has(bId);
              const fromStart = a.type === 'start' || b.type === 'start';
              return (
                <g key={`${aId}-${bId}`}>
                  {/* Outer glow for active paths */}
                  {bothReachable && (
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={fromStart ? '#fb7185' : '#38bdf8'}
                      strokeWidth={1.35}
                      strokeLinecap="round"
                      opacity={0.28}
                    />
                  )}
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={
                      bothReachable
                        ? fromStart
                          ? '#f43f5e'
                          : '#e0f2fe'
                        : '#6366f1'
                    }
                    strokeWidth={bothReachable ? 0.65 : 0.4}
                    strokeDasharray={bothReachable ? undefined : '1.4 1.4'}
                    strokeLinecap="round"
                    opacity={bothReachable ? 0.95 : 0.4}
                  />
                </g>
              );
            })}
          </svg>

          {/* Positioned Interactive Nodes */}
          {graph.nodes.map((node) => {
            const isReachable = reachableIds.has(node.id);
            const isDone = completedSet.has(node.id);
            const isSelected = selectedNodeId === node.id;

            if (node.type === 'start') {
              return (
                <div
                  key={node.id}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
                >
                  <div className="relative flex h-12 w-12 items-center justify-center drop-shadow-[0_0_12px_rgba(56,189,248,0.75)]">
                    <svg viewBox="0 0 100 100" className="h-full w-full">
                      <polygon
                        points="50,5 63,36 96,38 70,59 79,92 50,73 21,92 30,59 4,38 37,36"
                        fill="#f43f5e"
                        stroke="#7dd3fc"
                        strokeWidth="6"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="absolute text-[9px] font-black uppercase tracking-wider text-white drop-shadow">
                      {node.label}
                    </span>
                  </div>
                </div>
              );
            }

            if (node.type === 'gate') {
              const affordable = canAffordGate(node, save);
              const costEntries = Object.entries(node.gateCost ?? {}) as Array<
                [MegaverseTagKey, number]
              >;
              const downstreamLabels = graph.edges
                .filter(([from]) => from === node.id)
                .map(([, to]) => nodeMap.get(to)?.label)
                .filter(Boolean)
                .join(' + ');

              return (
                <button
                  key={node.id}
                  type="button"
                  disabled={!isReachable || isDone || !affordable}
                  onClick={() => onPayGate(node)}
                  title={
                    isDone
                      ? `Gate aberto: ${downstreamLabels || node.label}`
                      : !isReachable
                        ? `Caminho bloqueado (${downstreamLabels || node.label})`
                        : affordable
                          ? `Clique para gastar e desbloquear: ${downstreamLabels || node.label}`
                          : `Recursos insuficientes para: ${downstreamLabels || node.label}`
                  }
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-lg border-2 px-2 py-1 text-[10px] font-black shadow-md transition ${
                    isDone
                      ? 'border-emerald-300 bg-emerald-600/90 text-white'
                      : isReachable && affordable
                        ? 'animate-pulse border-amber-200 bg-amber-400 text-slate-950 shadow-[0_0_12px_rgba(251,191,36,0.75)] hover:scale-110 hover:bg-amber-300'
                        : isReachable
                          ? 'border-amber-400/60 bg-slate-900/95 text-amber-300'
                          : 'border-indigo-400/30 bg-slate-950/85 text-slate-500 opacity-65'
                  }`}
                >
                  {isDone ? (
                    '🔓'
                  ) : (
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      {!isReachable && <Lock className="h-2.5 w-2.5" />}
                      {costEntries.map(
                        ([tag, amt]) =>
                          `${amt}${MEGAVERSE_TAG_META[tag]?.icon ?? tag}`,
                      )}
                    </span>
                  )}
                </button>
              );
            }

            if (node.type === 'villain') {
              const imgUrl = resolveNodeImage(node);
              return (
                <button
                  key={node.id}
                  type="button"
                  disabled={!isReachable}
                  onClick={() => onSelectVillainNode(node)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border-2 p-1 text-left transition ${
                    !isReachable
                      ? 'cursor-not-allowed border-slate-600/60 bg-slate-950/85 text-slate-400 opacity-60 grayscale'
                      : isSelected
                        ? 'z-20 scale-110 border-amber-300 bg-gradient-to-b from-red-700 to-red-950 text-white shadow-[0_0_18px_rgba(251,191,36,0.65)] ring-2 ring-amber-400/60'
                        : isDone
                          ? 'z-10 border-emerald-400 bg-gradient-to-b from-emerald-800/90 to-slate-950 text-emerald-100 shadow-lg'
                          : 'z-10 border-red-500 bg-gradient-to-b from-red-800/95 to-slate-950 text-white shadow-lg hover:z-20 hover:scale-105'
                  }`}
                >
                  {/* Golden Trophy Badge (Original style) */}
                  {node.stars && (
                    <span className="absolute -right-2 -top-2 inline-flex items-center gap-0.5 rounded-full border border-amber-200 bg-amber-500 px-1.5 py-0.5 text-[9px] font-black text-slate-950 shadow">
                      <Trophy className="h-2.5 w-2.5" />
                      {node.stars}
                    </span>
                  )}

                  <div className="flex items-center gap-1.5 pr-1">
                    {imgUrl ? (
                      <img
                        src={imgUrl}
                        alt={node.label}
                        className="h-8 w-8 shrink-0 rounded-md border border-white/30 object-cover bg-slate-900"
                      />
                    ) : (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/20 bg-red-950 text-xs font-black">
                        😈
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 whitespace-nowrap text-[10px] font-black leading-tight">
                        {!isReachable && <Lock className="h-2.5 w-2.5" />}
                        {isDone && (
                          <CheckCircle2 className="h-3 w-3 text-emerald-300" />
                        )}
                        <span className="max-w-[92px] truncate">
                          {node.label}
                        </span>
                      </div>
                      {node.autoReward && (
                        <div className="mt-0.5 flex flex-wrap gap-0.5 text-[9px] text-amber-200">
                          {Object.entries(node.autoReward.tags ?? {}).map(
                            ([tag, amt]) => (
                              <span key={tag}>
                                +{amt}
                                {MEGAVERSE_TAG_META[tag as MegaverseTagKey]?.icon}
                              </span>
                            ),
                          )}
                          {node.autoReward.portals ? (
                            <span>+{node.autoReward.portals}🌀</span>
                          ) : null}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            }

            // Hero or Unlock node (comic card style: grayscale when locked, vibrant when unlocked/reachable)
            const imgUrl = resolveNodeImage(node);
            const isHeroNode = node.type === 'hero';
            return (
              <button
                key={node.id}
                type="button"
                disabled={!isReachable || isDone}
                onClick={() => onClaimHeroOrUnlock(node)}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border-2 px-2 py-1 text-left transition ${
                  isDone
                    ? 'z-10 border-emerald-400 bg-emerald-950/90 text-emerald-100 shadow-md'
                    : isReachable
                      ? isHeroNode
                        ? 'z-10 border-sky-300 bg-gradient-to-b from-sky-800/95 to-slate-950 text-white shadow-lg hover:scale-105'
                        : 'z-10 border-indigo-300 bg-gradient-to-b from-indigo-800/95 to-slate-950 text-indigo-100 shadow-lg hover:scale-105'
                      : 'border-slate-500/50 bg-slate-900/85 text-slate-400 opacity-65 grayscale'
                }`}
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap text-[10px] font-bold">
                  {imgUrl && (
                    <img
                      src={imgUrl}
                      alt={node.label}
                      className={`h-6 w-6 shrink-0 rounded border border-white/30 object-cover ${
                        !isReachable && !isDone ? 'grayscale' : ''
                      }`}
                    />
                  )}
                  <span>
                    {isDone ? '✓ ' : isReachable ? '+ ' : '🔒 '}
                    {node.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Legend */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-1.5 text-[10px] text-slate-300">
        <span>🔴 Vilão (clique para batalhar)</span>
        <span>🟡 Gate (clique para gastar &amp; abrir)</span>
        <span>🔵 Herói / Item alcançável</span>
        <span>✅ Concluído</span>
        <span className="ml-auto text-slate-400">
          Arraste/role o mapa em telas menores ou use o zoom acima
        </span>
      </div>
    </div>
  );
}
