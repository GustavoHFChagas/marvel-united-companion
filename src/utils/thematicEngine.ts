import {
  Hero,
  HeroSuggestion,
  LocationItem,
  LocationSuggestion,
  THEME_LABELS,
  ThemeTag,
  Villain,
} from '../types/marvel';
import { EquipmentCard } from '../data/equipment';
import { TeamDeck } from '../data/teams';
import { Companion } from '../data/companions';
import { getHeroBggStat } from '../data/bggStats';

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

/**
 * Picks a random villain from the available list, optionally filtered by ThemeTag.
 */
export function pickRandomVillain(
  availableVillains: Villain[],
  themeFilter?: ThemeTag | 'all',
): Villain | null {
  const pool =
    themeFilter && themeFilter !== 'all'
      ? availableVillains.filter((v) => v.themes.includes(themeFilter))
      : availableVillains;
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * Finds Team Decks compatible with all selected hero names (excluding wildcard-only unless needed, sorted by specificity).
 */
export function findCompatibleTeamDecks(
  selectedHeroNames: string[],
  allTeams: TeamDeck[],
): TeamDeck[] {
  if (selectedHeroNames.length === 0) return [];
  const normalized = selectedHeroNames.map((n) => n.toLowerCase());
  return allTeams
    .filter((team) => {
      if (team.members.includes('*')) return true;
      const memberSet = new Set(team.members.map((m) => m.toLowerCase()));
      return normalized.every((heroName) => memberSet.has(heroName));
    })
    .sort((a, b) => {
      if (a.members.includes('*')) return 1;
      if (b.members.includes('*')) return -1;
      return a.members.length - b.members.length;
    });
}

/**
 * Finds Equipment cards belonging to any of the provided hero names.
 */
export function findEquipmentForHeroes(
  heroNames: string[],
  allEquipment: EquipmentCard[],
): EquipmentCard[] {
  if (heroNames.length === 0) return [];
  const nameSet = new Set(heroNames.map((n) => n.toLowerCase()));
  return allEquipment.filter((eq) => nameSet.has(eq.owner.toLowerCase()));
}

/**
 * Ranks Pet or Symbiote companions by thematic overlap with the villain.
 */
export function suggestCompanions(
  villain: Villain,
  companions: Companion[],
): Array<{ companion: Companion; score: number }> {
  return companions
    .map((companion) => {
      const matches = companion.themes.filter((t) =>
        villain.themes.includes(t),
      ).length;
      return { companion, score: matches * 20 };
    })
    .sort((a, b) => b.score - a.score);
}

/**
 * Picks a balanced thematic team of `teamSize` heroes from the hero pool,
 * pairing -TK heroes with +TK token-givers when present.
 */
export function suggestBalancedTeam(
  pool: HeroSuggestion[],
  teamSize: number,
  seed = 0,
): Hero[] {
  void seed;
  if (pool.length === 0 || teamSize <= 0) return [];
  const topCandidates = pool.slice(0, Math.max(teamSize * 2, 8)).map((p) => p.hero);
  const shuffled = [...topCandidates].sort(() => Math.random() - 0.5);
  const picked = shuffled.slice(0, Math.min(teamSize, shuffled.length));

  // If a -TK hero is picked and no +TK hero is present, swap last slot with a +TK hero if available
  const hasNeeder = picked.some((h) => getHeroBggStat(h.id)?.tokenNeeder);
  const hasGiver = picked.some((h) => getHeroBggStat(h.id)?.tokenGiver);
  if (hasNeeder && !hasGiver && picked.length > 1) {
    const giver = pool
      .map((p) => p.hero)
      .find(
        (h) =>
          getHeroBggStat(h.id)?.tokenGiver &&
          !picked.some((p) => p.id === h.id),
      );
    if (giver) {
      picked[picked.length - 1] = giver;
    }
  }
  return picked;
}
