import { describe, expect, it } from 'vitest';
import { EXPANSIONS } from '../data/expansions';
import { HEROES } from '../data/heroes';
import { LOCATIONS } from '../data/locations';
import { VILLAINS } from '../data/villains';
import { EQUIPMENT_CARDS } from '../data/equipment';
import { TEAM_DECKS } from '../data/teams';
import { OFFICIAL_CAMPAIGNS } from '../data/campaigns';
import {
  CHALLENGES,
  GAUNTLET_MODES,
  REFERENCE_CARDS,
} from '../data/gauntletsAndChallenges';
import {
  DEFAULT_MEGAVERSE_SAVE,
  MEGAVERSE_SECTIONS,
} from '../data/megaverse';
import {
  findCompatibleTeamDecks,
  findEquipmentForHeroes,
  pickRandomVillain,
  suggestHeroPool,
  suggestLocations,
} from './thematicEngine';

const ALL_EXPANSIONS = new Set(EXPANSIONS.map((e) => e.id));

describe('thematicEngine', () => {
  it('contains the full Marvel United roster across all seasons', () => {
    expect(EXPANSIONS.length).toBeGreaterThanOrEqual(44);
    expect(HEROES.length).toBeGreaterThanOrEqual(240);
    expect(VILLAINS.length).toBeGreaterThanOrEqual(140);
    expect(LOCATIONS.length).toBeGreaterThanOrEqual(115);
  });

  it('suggests 6 thematic locations prioritizing signature locations for Ultron', () => {
    const ultron = VILLAINS.find((v) => v.id === 'ultron')!;
    const results = suggestLocations(ultron, LOCATIONS, {
      ownedExpansionIds: ALL_EXPANSIONS,
      count: 6,
      jitter: 0,
    });

    expect(results).toHaveLength(6);
    const ids = results.map((r) => r.location.id);
    expect(ids).toContain('avengers-tower');
    expect(ids).toContain('stark-labs');
  });

  it('preserves locked locations even if they are not top-scored', () => {
    const ultron = VILLAINS.find((v) => v.id === 'ultron')!;
    const locked = new Set(['royal-palace']);
    const results = suggestLocations(ultron, LOCATIONS, {
      ownedExpansionIds: ALL_EXPANSIONS,
      lockedLocationIds: locked,
      count: 6,
      jitter: 0,
    });

    expect(results).toHaveLength(6);
    expect(results.map((r) => r.location.id)).toContain('royal-palace');
  });

  it('filters locations and heroes by ownedExpansionIds', () => {
    const redSkull = VILLAINS.find((v) => v.id === 'red-skull')!;
    const coreOnly = new Set(['avengers-core']);

    const locs = suggestLocations(redSkull, LOCATIONS, {
      ownedExpansionIds: coreOnly,
      count: 6,
      jitter: 0,
    });
    expect(locs.every((l) => l.location.expansionId === 'avengers-core')).toBe(
      true,
    );

    const heroes = suggestHeroPool(redSkull, HEROES, {
      ownedExpansionIds: coreOnly,
      poolSize: 10,
    });
    expect(heroes.every((h) => h.hero.expansionId === 'avengers-core')).toBe(
      true,
    );
    expect(heroes.length).toBeLessThanOrEqual(10);
  });

  it('suggests a thematic hero pool larger than 4 with nemesis heroes at the top', () => {
    const greenGoblin = VILLAINS.find((v) => v.id === 'green-goblin')!;
    const pool = suggestHeroPool(greenGoblin, HEROES, {
      ownedExpansionIds: ALL_EXPANSIONS,
      poolSize: 10,
    });

    expect(pool).toHaveLength(10);
    const topIds = pool.slice(0, 4).map((p) => p.hero.id);
    expect(topIds).toContain('spider-man');
    expect(topIds).toContain('miles-morales');
  });

  it('finds compatible team decks and equipment for selected heroes', () => {
    const teams = findCompatibleTeamDecks(
      ['Captain America', 'Iron Man', 'Thor'],
      TEAM_DECKS,
    );
    expect(teams.some((t) => t.name === 'Avengers')).toBe(true);

    const gear = findEquipmentForHeroes(
      ['Captain America', 'Iron Man'],
      EQUIPMENT_CARDS,
    );
    expect(gear.some((g) => g.name === "Captain America's Shield")).toBe(true);
    expect(gear.some((g) => g.name === 'Omnibeam')).toBe(true);
  });

  it('randomizes villains with optional theme filtering', () => {
    const cosmic = pickRandomVillain(VILLAINS, 'cosmic');
    expect(cosmic).not.toBeNull();
    expect(cosmic!.themes).toContain('cosmic');
  });

  it('includes all 8 official campaigns, 7 gauntlets, and 15 challenges', () => {
    expect(OFFICIAL_CAMPAIGNS).toHaveLength(8);
    expect(GAUNTLET_MODES).toHaveLength(7);
    expect(CHALLENGES).toHaveLength(15);
    expect(REFERENCE_CARDS).toHaveLength(36);
  });

  it('includes all 18 megaverse sections and valid default save schema', () => {
    expect(MEGAVERSE_SECTIONS).toHaveLength(18);
    expect(DEFAULT_MEGAVERSE_SAVE.specialRewards.PORTAL).toBe(2);
    expect(DEFAULT_MEGAVERSE_SAVE.connectedPaths).toContain('JOURNEY_GROUP_1');
  });
});
