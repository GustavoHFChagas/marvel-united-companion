import { CheckSquare, Square, Layers } from 'lucide-react';
import { EXPANSIONS } from '../data/expansions';
import { getExpansionBoxArt } from '../data/boxImages';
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
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-slate-800 bg-slate-900/80 p-4 shadow-lg">
        <div className="flex items-center gap-3">
          <Layers className="h-6 w-6 text-red-500" />
          <div>
            <h2 className="text-lg font-black uppercase text-white">
              Minha Coleção
            </h2>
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
            className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-bold text-white transition hover:bg-red-500"
          >
            Selecionar Tudo (All-In)
          </button>
          <button
            type="button"
            onClick={onSelectCoreOnly}
            className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm font-semibold text-slate-200 transition hover:bg-slate-700"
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
              className="rounded-2xl border-2 border-slate-800 bg-slate-900/60 p-4"
            >
              <h3 className="mb-3 border-b border-slate-800 pb-2 text-xs font-black uppercase tracking-wider text-amber-400">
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
                        className={`flex w-full items-center gap-3 rounded-xl border p-2 text-left text-sm transition ${
                          checked
                            ? 'border-emerald-500/40 bg-emerald-950/20 text-slate-100'
                            : 'border-slate-800/80 bg-slate-950/50 text-slate-500 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={getExpansionBoxArt(exp.id)}
                          alt={exp.name}
                          loading="lazy"
                          className="h-10 w-10 shrink-0 rounded-lg border border-slate-700 object-cover"
                        />
                        <span className="min-w-0 flex-1 truncate font-semibold">
                          {exp.name}
                        </span>
                        {checked ? (
                          <CheckSquare className="h-4 w-4 shrink-0 text-emerald-400" />
                        ) : (
                          <Square className="h-4 w-4 shrink-0 text-slate-500" />
                        )}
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
