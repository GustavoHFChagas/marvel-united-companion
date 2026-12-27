import { useEffect, useState } from 'react';
import { Compass, Layers, Map as MapIcon, Shield, BookOpen } from 'lucide-react';
import { EXPANSIONS } from './data/expansions';
import { CollectionView } from './components/CollectionView';
import { ThematicHelper } from './components/ThematicHelper';

type Tab = 'helper' | 'collection' | 'campaigns' | 'megaverse';

const STORAGE_KEY = 'mu-helper-owned-expansions-v1';

function loadInitialOwnedExpansions(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as string[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return new Set(parsed);
      }
    }
  } catch {
    // Fallback to all expansions
  }
  return new Set(EXPANSIONS.map((e) => e.id));
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('helper');
  const [ownedExpansionIds, setOwnedExpansionIds] = useState<Set<string>>(
    loadInitialOwnedExpansions,
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(Array.from(ownedExpansionIds)),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [ownedExpansionIds]);

  function handleToggleExpansion(id: string) {
    setOwnedExpansionIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function handleSelectAll() {
    setOwnedExpansionIds(new Set(EXPANSIONS.map((e) => e.id)));
  }

  function handleSelectCoreOnly() {
    setOwnedExpansionIds(
      new Set(EXPANSIONS.filter((e) => e.type === 'core').map((e) => e.id)),
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600 shadow-lg shadow-red-600/20">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-white">
                Marvel United — Thematic Helper
              </h1>
              <p className="text-xs text-slate-400">
                Locais temáticos por vilão, pool de heróis & tracker de campanhas
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('helper')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                activeTab === 'helper'
                  ? 'bg-red-600 text-white'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Compass className="h-4 w-4" />
              Helper Temático
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('collection')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                activeTab === 'collection'
                  ? 'bg-red-600 text-white'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Layers className="h-4 w-4" />
              Coleção ({ownedExpansionIds.size}/{EXPANSIONS.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('campaigns')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                activeTab === 'campaigns'
                  ? 'bg-red-600 text-white'
                  : 'bg-slate-800/80 text-slate-400 hover:bg-slate-800'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              Campanhas (Fase 2)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('megaverse')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                activeTab === 'megaverse'
                  ? 'bg-red-600 text-white'
                  : 'bg-slate-800/80 text-slate-400 hover:bg-slate-800'
              }`}
            >
              <MapIcon className="h-4 w-4" />
              Megaverse (Fase 3)
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        {activeTab === 'helper' && (
          <ThematicHelper ownedExpansionIds={ownedExpansionIds} />
        )}
        {activeTab === 'collection' && (
          <CollectionView
            ownedExpansionIds={ownedExpansionIds}
            onToggleExpansion={handleToggleExpansion}
            onSelectAll={handleSelectAll}
            onSelectCoreOnly={handleSelectCoreOnly}
          />
        )}
        {activeTab === 'campaigns' && (
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-8 text-center">
            <BookOpen className="mx-auto mb-3 h-10 w-10 text-amber-400" />
            <h2 className="text-xl font-bold text-white">
              Fase 2: Campanhas Oficiais (Campaign Decks)
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400">
              Em breve: tracker completo das 8 campanhas oficiais (Age of
              Apocalypse, Age of Ultron, Avengers vs. X-Men, Dark Phoenix Saga,
              Maximum Carnage, War of Kings, World War Hulk, X-Cutioner&apos;s
              Song) com controle de roster, eventos e sugestões temáticas de
              locais e heróis.
            </p>
          </div>
        )}
        {activeTab === 'megaverse' && (
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-8 text-center">
            <MapIcon className="mx-auto mb-3 h-10 w-10 text-sky-400" />
            <h2 className="text-xl font-bold text-white">
              Fase 3: Mapa Interativo do Megaverse
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400">
              Em breve: réplica estática do mapa do Megaverse com nós, portais,
              save/export JSON e integração direta com o Helper Temático em cada
              batalha.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
