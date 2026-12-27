import { CheckSquare, Square, Layers } from 'lucide-react';
import { EXPANSIONS } from '../data/expansions';
import { Season } from '../types/marvel';

interface CollectionViewProps {
  ownedExpansionIds: Set<string>;
  onToggleExpansion: (id: string) => void;
  onSelectAll: () => void;
  onSelectCoreOnly: () => void;
}

const SEASON_TITLES: Record<Season, string> = {
  S1: 'Season 1 — Marvel United (Original)',
  S2: 'Season 2 — X-Men United',
  S3: 'Season 3 — Multiverse',
};

export function CollectionView({
  ownedExpansionIds,
  onToggleExpansion,
  onSelectAll,
  onSelectCoreOnly,
}: CollectionViewProps) {
  const seasons: Season[] = ['S1', 'S2', 'S3'];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
        <div className="flex items-center gap-3">
          <Layers className="h-6 w-6 text-red-500" />
          <div>
            <h2 className="text-lg font-bold text-white">Minha Coleção</h2>
            <p className="text-sm text-slate-400">
              {ownedExpansionIds.size} de {EXPANSIONS.length} caixas/expansões
              ativas nas sugestões.
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onSelectAll}
            className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-red-500"
          >
            Selecionar Tudo (All-In)
          </button>
          <button
            type="button"
            onClick={onSelectCoreOnly}
            className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm font-medium text-slate-200 transition hover:bg-slate-700"
          >
            Apenas Core Boxes
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {seasons.map((season) => {
          const items = EXPANSIONS.filter((e) => e.season === season);
          return (
            <div
              key={season}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-4"
            >
              <h3 className="mb-3 border-b border-slate-800 pb-2 text-sm font-semibold uppercase tracking-wider text-amber-400">
                {SEASON_TITLES[season]}
              </h3>
              <ul className="space-y-2">
                {items.map((exp) => {
                  const checked = ownedExpansionIds.has(exp.id);
                  return (
                    <li key={exp.id}>
                      <button
                        type="button"
                        onClick={() => onToggleExpansion(exp.id)}
                        className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm transition hover:bg-slate-800/80"
                      >
                        {checked ? (
                          <CheckSquare className="h-4 w-4 shrink-0 text-emerald-400" />
                        ) : (
                          <Square className="h-4 w-4 shrink-0 text-slate-500" />
                        )}
                        <span
                          className={
                            checked ? 'text-slate-100' : 'text-slate-500'
                          }
                        >
                          {exp.name}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
