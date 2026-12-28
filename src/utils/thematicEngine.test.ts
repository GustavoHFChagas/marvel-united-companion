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
import { SECTION_GRAPHS } from '../data/megaverseGraph';
import {
  applyGateUnlock,
  applyNodeRewards,
  computeReachableNodeIds,
} from './megaverseEngine';
import {
  findCompatibleTeamDecks,
  findEquipmentForHeroes,
  pickRandomVillain,
  suggestBalancedTeam,
  suggestHeroPool,
  suggestLocations,
} from './thematicEngine';
import { SINISTER_SIX_MEMBERS } from '../data/sinisterSix';
import { getHeroBggStat, getVillainBggStat } from '../data/bggStats';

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

  it('enforces Megaverse graph gating and auto-rewards for Klaw and Cosmic Ghost Rider', () => {
    const journey = SECTION_GRAPHS.JOURNEY;
    const initialReachable = computeReachableNodeIds(journey, new Set());
    expect(initialReachable.has('mv-klaw')).toBe(true);
    expect(initialReachable.has('j-wakandans')).toBe(false);
    expect(initialReachable.has('j-spidey-2099')).toBe(false);
    expect(initialReachable.has('mv-emperor-doom')).toBe(false);
    expect(
      journey.nodes.find((n) => n.id === 'j-gate-doom')?.gateCost?.PLANET,
    ).toBe(3);

    // Defeating Klaw grants 1 Brain, 2 Gear and unlocks the gate node
    const klawNode = journey.nodes.find((n) => n.id === 'mv-klaw')!;
    const afterKlaw = applyNodeRewards(klawNode, DEFAULT_MEGAVERSE_SAVE);
    expect(afterKlaw.tags.BRAIN).toBe(1);
    expect(afterKlaw.tags.GEAR).toBe(2);

    const afterKlawReachable = computeReachableNodeIds(
      journey,
      new Set(afterKlaw.completedBtns),
    );
    expect(afterKlawReachable.has('j-gate-wakanda')).toBe(true);
    expect(afterKlawReachable.has('j-wakandans')).toBe(false);

    // Paying 1 Key opens Wakandans
    const gateNode = journey.nodes.find((n) => n.id === 'j-gate-wakanda')!;
    const withKey = { ...afterKlaw, tags: { ...afterKlaw.tags, KEY: 1 } };
    const afterGate = applyGateUnlock(gateNode, withKey);
    expect(afterGate.tags.KEY).toBe(0);
    const afterGateReachable = computeReachableNodeIds(
      journey,
      new Set(afterGate.completedBtns),
    );
    expect(afterGateReachable.has('j-wakandans')).toBe(true);

    // Defeating Cosmic Ghost Rider grants hero + Planet + Magic + Gear + 1 Portal
    const cgrNode = journey.nodes.find((n) => n.id === 'mv-cosmic-gr')!;
    const afterCgr = applyNodeRewards(cgrNode, afterGate);
    expect(afterCgr.heroes.COSMIC_GHOST_RIDER).toBeDefined();
    expect(afterCgr.tags.PLANET).toBe(1);
    expect(afterCgr.tags.MAGIC).toBe(1);
    expect(afterCgr.specialRewards.PORTAL).toBe(3);
  });

  it('provides all 22 Sinister Six Assembled members, BGG stats, and editable team suggestion', () => {
    expect(SINISTER_SIX_MEMBERS).toHaveLength(22);
    expect(getVillainBggStat('thanos')?.difficulty).toBe(4);
    expect(getHeroBggStat('captain-america')?.tokenGiver).toBe(true);

    const ultron = VILLAINS.find((v) => v.id === 'ultron')!;
    const pool = suggestHeroPool(ultron, HEROES, {
      ownedExpansionIds: ALL_EXPANSIONS,
      poolSize: 10,
    });
    const team3 = suggestBalancedTeam(pool, 3, 1);
    expect(team3).toHaveLength(3);
  });

  it('enforces mutually exclusive Civil War side choice (Cap vs Iron Man) in WAR graph', () => {
    const warGraph = SECTION_GRAPHS.WAR;
    const before = computeReachableNodeIds(warGraph, new Set());
    expect(before.has('w-cap')).toBe(true);
    expect(before.has('w-ironman')).toBe(true);

    const afterCap = computeReachableNodeIds(warGraph, new Set(['w-cap']));
    expect(afterCap.has('w-cap')).toBe(true);
    expect(afterCap.has('w-ironman')).toBe(false);
    expect(afterCap.has('w-iron-spider')).toBe(false);
    expect(afterCap.has('w-stature')).toBe(true);
  });
});
