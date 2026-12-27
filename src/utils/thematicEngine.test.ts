import { describe, expect, it } from 'vitest';
import { EXPANSIONS } from '../data/expansions';
import { HEROES } from '../data/heroes';
import { LOCATIONS } from '../data/locations';
import { VILLAINS } from '../data/villains';
import { suggestHeroPool, suggestLocations } from './thematicEngine';

const ALL_EXPANSIONS = new Set(EXPANSIONS.map((e) => e.id));

describe('thematicEngine', () => {
  it('suggests 6 thematic locations prioritizing signature locations for Ultron', () => {
    const ultron = VILLAINS.find((v) => v.id === 'vil-ultron')!;
    const results = suggestLocations(ultron, LOCATIONS, {
      ownedExpansionIds: ALL_EXPANSIONS,
      count: 6,
      jitter: 0,
    });

    expect(results).toHaveLength(6);
    const ids = results.map((r) => r.location.id);
    expect(ids).toContain('loc-avengers-tower');
    expect(ids).toContain('loc-stark-labs');
  });

  it('preserves locked locations even if they are not top-scored', () => {
    const ultron = VILLAINS.find((v) => v.id === 'vil-ultron')!;
    const locked = new Set(['loc-wakanda-palace']);
    const results = suggestLocations(ultron, LOCATIONS, {
      ownedExpansionIds: ALL_EXPANSIONS,
      lockedLocationIds: locked,
      count: 6,
      jitter: 0,
    });

    expect(results).toHaveLength(6);
    expect(results.map((r) => r.location.id)).toContain('loc-wakanda-palace');
  });

  it('filters locations and heroes by ownedExpansionIds', () => {
    const redSkull = VILLAINS.find((v) => v.id === 'vil-red-skull')!;
    const coreOnly = new Set(['s1-core']);

    const locs = suggestLocations(redSkull, LOCATIONS, {
      ownedExpansionIds: coreOnly,
      count: 6,
      jitter: 0,
    });
    expect(locs.every((l) => l.location.expansionId === 's1-core')).toBe(true);

    const heroes = suggestHeroPool(redSkull, HEROES, {
      ownedExpansionIds: coreOnly,
      poolSize: 10,
    });
    expect(heroes.every((h) => h.hero.expansionId === 's1-core')).toBe(true);
    expect(heroes.length).toBeLessThanOrEqual(10);
  });

  it('suggests a thematic hero pool larger than 4 with nemesis heroes at the top', () => {
    const greenGoblin = VILLAINS.find((v) => v.id === 'vil-green-goblin')!;
    const pool = suggestHeroPool(greenGoblin, HEROES, {
      ownedExpansionIds: ALL_EXPANSIONS,
      poolSize: 10,
    });

    expect(pool).toHaveLength(10);
    const topIds = pool.slice(0, 4).map((p) => p.hero.id);
    expect(topIds).toContain('hero-spider-man');
    expect(topIds).toContain('hero-miles-morales');
  });
});
