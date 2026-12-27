import { Lock, Star, CheckCircle2 } from 'lucide-react';
import { MEGAVERSE_TAG_META, MegaverseSave, MegaverseTagKey } from '../data/megaverse';
import { GraphNode, SectionGraph } from '../data/megaverseGraph';
import { canAffordGate } from '../utils/megaverseEngine';

interface MegaverseGraphBoardProps {
  graph: SectionGraph;
  save: MegaverseSave;
  reachableIds: Set<string>;
  selectedNodeId?: string;
  onSelectVillainNode: (node: GraphNode) => void;
  onPayGate: (node: GraphNode) => void;
  onClaimHeroOrUnlock: (node: GraphNode) => void;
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
  const completedSet = new Set(save.completedBtns);
  const nodeMap = new Map(graph.nodes.map((n) => [n.id, n]));

  return (
    <div className="relative h-[460px] w-full overflow-hidden rounded-2xl border-2 border-indigo-500/40 bg-gradient-to-br from-indigo-950/80 via-slate-950 to-blue-950/70 shadow-inner">
      {/* SVG Edges */}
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
          return (
            <line
              key={`${aId}-${bId}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={bothReachable ? '#38bdf8' : '#334155'}
              strokeWidth={bothReachable ? 0.7 : 0.45}
              strokeDasharray={bothReachable ? undefined : '1.5 1.5'}
              opacity={bothReachable ? 0.9 : 0.55}
            />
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
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-amber-300 bg-red-600 px-3 py-1 text-[11px] font-black uppercase text-white shadow-lg"
            >
              {node.label}
            </div>
          );
        }

        if (node.type === 'gate') {
          const affordable = canAffordGate(node, save);
          const costEntries = Object.entries(node.gateCost ?? {}) as Array<
            [MegaverseTagKey, number]
          >;
          return (
            <button
              key={node.id}
              type="button"
              disabled={!isReachable || isDone || !affordable}
              onClick={() => onPayGate(node)}
              title={
                isDone
                  ? 'Gate aberto!'
                  : !isReachable
                    ? 'Caminho bloqueado'
                    : affordable
                      ? 'Clique para gastar e abrir'
                      : 'Recursos insuficientes'
              }
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border-2 px-2 py-1 text-[10px] font-black transition ${
                isDone
                  ? 'border-emerald-400 bg-emerald-900/80 text-emerald-200'
                  : isReachable && affordable
                    ? 'animate-pulse border-amber-300 bg-amber-500 text-slate-950 shadow-lg hover:bg-amber-400'
                    : isReachable
                      ? 'border-amber-500/50 bg-slate-900/90 text-amber-300'
                      : 'border-slate-700 bg-slate-950/80 text-slate-500 opacity-60'
              }`}
            >
              {isDone ? '🔓 Aberto' : (
                <span className="inline-flex items-center gap-1">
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
          return (
            <button
              key={node.id}
              type="button"
              disabled={!isReachable}
              onClick={() => onSelectVillainNode(node)}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border-2 px-2.5 py-1.5 text-left transition ${
                !isReachable
                  ? 'cursor-not-allowed border-slate-700 bg-slate-950/80 text-slate-500 opacity-55'
                  : isSelected
                    ? 'z-10 scale-105 border-amber-400 bg-red-950 text-white shadow-xl'
                    : isDone
                      ? 'border-emerald-400 bg-emerald-950/90 text-emerald-100'
                      : 'border-red-500 bg-red-950/90 text-white hover:scale-105'
              }`}
            >
              <div className="flex items-center gap-1 whitespace-nowrap text-[10px] font-black">
                {!isReachable && <Lock className="h-2.5 w-2.5" />}
                {isDone && <CheckCircle2 className="h-3 w-3 text-emerald-400" />}
                <span>{node.label}</span>
                {node.stars && (
                  <span className="inline-flex items-center gap-0.5 text-amber-300">
                    <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                    {node.stars}
                  </span>
                )}
              </div>
              {node.autoReward && (
                <div className="mt-0.5 flex flex-wrap gap-0.5 text-[9px]">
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
            </button>
          );
        }

        // hero or unlock node
        return (
          <button
            key={node.id}
            type="button"
            disabled={!isReachable || isDone}
            onClick={() => onClaimHeroOrUnlock(node)}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border px-2 py-1 text-[10px] font-bold transition ${
              isDone
                ? 'border-emerald-400/70 bg-emerald-950/80 text-emerald-200'
                : isReachable
                  ? 'border-sky-400 bg-sky-950/90 text-sky-100 hover:bg-sky-800'
                  : 'border-slate-700 bg-slate-950/80 text-slate-500 opacity-55'
            }`}
          >
            {isDone ? '✓ ' : isReachable ? '+ ' : '🔒 '}
            {node.label}
          </button>
        );
      })}
    </div>
  );
}
