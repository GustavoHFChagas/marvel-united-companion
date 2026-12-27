import {
  Hero,
  HeroSuggestion,
  LocationItem,
  LocationSuggestion,
  THEME_LABELS,
  Villain,
} from '../types/marvel';

export interface SuggestLocationsOptions {
  ownedExpansionIds: Set<string>;
  lockedLocationIds?: Set<string>;
  count?: number;
  /** Random seed or jitter factor (0 = strictly deterministic by score) */
  jitter?: number;
}

export interface SuggestHeroPoolOptions {
  ownedExpansionIds: Set<string>;
  poolSize?: number;
  includeAntiHeroes?: boolean;
}

/**
 * Suggests thematic locations for a given villain, keeping locked locations
 * and filling remaining slots from the highest-scoring thematic matches.
 */
export function suggestLocations(
  villain: Villain,
  allLocations: LocationItem[],
  options: SuggestLocationsOptions,
): LocationSuggestion[] {
  const {
    ownedExpansionIds,
    lockedLocationIds = new Set<string>(),
    count = 6,
    jitter = 12,
  } = options;

  const available = allLocations.filter((loc) =>
    ownedExpansionIds.has(loc.expansionId),
  );

  const scored: Array<LocationSuggestion & { sortScore: number }> = available.map(
    (loc) => {
      let score = 0;
      const reasons: string[] = [];

      if (villain.signatureLocationIds?.includes(loc.id)) {
        score += 50;
        reasons.push(`Local icônico de ${villain.name}`);
      }

      if (loc.expansionId === villain.expansionId) {
        score += 35;
        reasons.push('Mesma expansão do vilão');
      }

      const sharedThemes = loc.themes.filter((t) => villain.themes.includes(t));
      if (sharedThemes.length > 0) {
        score += sharedThemes.length * 20;
        reasons.push(
          `Tema: ${sharedThemes.map((t) => THEME_LABELS[t]).join(', ')}`,
        );
      }

      if (reasons.length === 0) {
        reasons.push('Local alternativo disponível na coleção');
      }

      const randomOffset = jitter > 0 ? Math.random() * jitter : 0;
      return {
        location: loc,
        score,
        reasons,
        sortScore: score + randomOffset,
      };
    },
  );

  const locked = scored.filter((item) => lockedLocationIds.has(item.location.id));
  const unlocked = scored
    .filter((item) => !lockedLocationIds.has(item.location.id))
    .sort((a, b) => b.sortScore - a.sortScore);

  const combined = [...locked, ...unlocked].slice(0, count);
  return combined.map(({ location, score, reasons }) => ({
    location,
    score,
    reasons,
  }));
}

/**
 * Suggests a pool of thematic heroes for a given villain (larger than the
 * 2-4 heroes that will actually play, giving the table lore-accurate options).
 */
export function suggestHeroPool(
  villain: Villain,
  allHeroes: Hero[],
  options: SuggestHeroPoolOptions,
): HeroSuggestion[] {
  const {
    ownedExpansionIds,
    poolSize = 10,
    includeAntiHeroes = true,
  } = options;

  const available = allHeroes.filter(
    (hero) =>
      ownedExpansionIds.has(hero.expansionId) &&
      (includeAntiHeroes || !hero.isAntiHero),
  );

  const scored: HeroSuggestion[] = available.map((hero) => {
    let score = 0;
    const reasons: string[] = [];

    if (villain.nemesisHeroIds?.includes(hero.id)) {
      score += 60;
      reasons.push(
        villain.comicArcs?.length
          ? `Rival direto / Arco: ${villain.comicArcs[0]}`
          : `Confronto clássico contra ${villain.name}`,
      );
    }

    if (hero.expansionId === villain.expansionId) {
      score += 35;
      reasons.push('Mesma caixa/expansão do vilão');
    }

    const sharedThemes = hero.themes.filter((t) => villain.themes.includes(t));
    if (sharedThemes.length > 0) {
      score += sharedThemes.length * 20;
      reasons.push(
        `Afinidade: ${sharedThemes.map((t) => THEME_LABELS[t]).join(', ')}`,
      );
    }

    if (reasons.length === 0) {
      reasons.push('Reforço disponível na coleção');
    }

    return { hero, score, reasons };
  });

  return scored.sort((a, b) => b.score - a.score).slice(0, poolSize);
}
