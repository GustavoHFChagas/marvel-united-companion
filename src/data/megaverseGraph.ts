import { MegaverseTagKey } from './megaverse';

export type GraphNodeType = 'start' | 'villain' | 'gate' | 'hero' | 'unlock';

export interface AutoReward {
  tags?: Partial<Record<MegaverseTagKey, number>>;
  portals?: number;
  actionTokens?: Partial<Record<'MOVE' | 'FIGHT' | 'HEROIC' | 'WILD', number>>;
  heroKeys?: Array<{ key: string; area: 'AVX' | 'MULTIVERSE' }>;
  infinityStone?: string;
}

export interface GraphNode {
  id: string;
  type: GraphNodeType;
  label: string;
  /** 0..100 SVG coordinates */
  x: number;
  y: number;
  villainId?: string;
  stars?: number;
  challenge?: string;
  gateCost?: Partial<Record<MegaverseTagKey, number>>;
  autoReward?: AutoReward;
  unlockKind?: 'hero' | 'team' | 'equipment' | 'pet';
  heroArea?: 'AVX' | 'MULTIVERSE';
}

export interface SectionGraph {
  sectionId: string;
  /** Whether this section starts unlocked without spending a STAR */
  startsUnlocked?: boolean;
  nodes: GraphNode[];
  edges: Array<[string, string]>;
}

export const SECTION_GRAPHS: Record<string, SectionGraph> = {
  JOURNEY: {
    sectionId: 'JOURNEY',
    startsUnlocked: true,
    nodes: [
      { id: 'j-start', type: 'start', label: 'START ★', x: 50, y: 52 },
      // 4 Starting Heroes directly connected to START
      { id: 'j-cap-carter', type: 'hero', label: 'Captain Carter', x: 26, y: 48, heroArea: 'MULTIVERSE', autoReward: { heroKeys: [{ key: 'CAPTAIN_CARTER', area: 'MULTIVERSE' }] } },
      { id: 'j-shuri', type: 'hero', label: 'Black Panther (Shuri)', x: 26, y: 66, heroArea: 'MULTIVERSE', autoReward: { heroKeys: [{ key: 'BLACK_PANTHER_SHURI', area: 'MULTIVERSE' }] } },
      { id: 'j-mighty-thor', type: 'hero', label: 'Mighty Thor', x: 74, y: 48, heroArea: 'MULTIVERSE', autoReward: { heroKeys: [{ key: 'MIGHTY_THOR', area: 'MULTIVERSE' }] } },
      { id: 'j-ironheart', type: 'hero', label: 'Ironheart', x: 74, y: 66, heroArea: 'MULTIVERSE', autoReward: { heroKeys: [{ key: 'IRONHEART', area: 'MULTIVERSE' }] } },

      // Maestro (top-left)
      { id: 'mv-maestro-start', type: 'villain', label: 'Maestro', villainId: 'maestro', stars: 3, x: 20, y: 28, autoReward: { tags: { KEY: 1, GEAR: 1 } } },
      { id: 'j-alchemax', type: 'unlock', label: 'Alchemax (Location)', x: 10, y: 12, unlockKind: 'equipment' },
      { id: 'j-jeff', type: 'unlock', label: 'Jeff (Pet)', x: 8, y: 46, unlockKind: 'pet' },

      // Emperor Doom (top-center)
      { id: 'j-gate-doom', type: 'gate', label: 'Gate: 3 Keys', x: 50, y: 34, gateCost: { KEY: 3 } },
      { id: 'mv-emperor-doom', type: 'villain', label: 'Emperor Doom', villainId: 'emperor-doom', stars: 4, x: 50, y: 16, autoReward: { tags: { STAR: 1, KEY: 1, GEAR: 1 } } },

      // Immortus (top-right)
      { id: 'mv-immortus', type: 'villain', label: 'Immortus', villainId: 'immortus', stars: 3, x: 82, y: 28, autoReward: { tags: { KEY: 1, HOURGLASS: 1 } } },
      { id: 'j-spidey-2099', type: 'hero', label: 'Spider-Man 2099', x: 92, y: 62, heroArea: 'MULTIVERSE', autoReward: { heroKeys: [{ key: 'SPIDER_MAN_2099', area: 'MULTIVERSE' }] } },

      // Klaw (bottom-left) -> Auto: 1 Brain, 2 Gear + 2 pts -> Gates for Wakandans & Shields
      { id: 'mv-klaw', type: 'villain', label: 'Klaw', villainId: 'klaw', stars: 2, x: 36, y: 82, autoReward: { tags: { BRAIN: 1, GEAR: 2 } } },
      { id: 'j-gate-wakanda', type: 'gate', label: 'Gate: 1 Key', x: 18, y: 84, gateCost: { KEY: 1 } },
      { id: 'j-wakandans', type: 'unlock', label: 'Wakandans Team', x: 8, y: 92, unlockKind: 'team' },
      { id: 'j-shuri-shield', type: 'unlock', label: 'Hard Light Shield (Shuri)', x: 24, y: 95, unlockKind: 'equipment' },
      { id: 'j-bp-shield', type: 'unlock', label: 'Hard Light Shield (BP)', x: 12, y: 74, unlockKind: 'equipment' },

      // Cosmic Ghost Rider (bottom-right) -> Auto: Hero CGR + Planet + Magic + Gear + 1 Portal + 2 pts
      { id: 'mv-cosmic-gr', type: 'villain', label: 'Cosmic Ghost Rider', villainId: 'cosmic-ghost-rider', stars: 2, x: 64, y: 82, autoReward: { tags: { PLANET: 1, MAGIC: 1, GEAR: 1 }, portals: 1, heroKeys: [{ key: 'COSMIC_GHOST_RIDER', area: 'MULTIVERSE' }] } },
      { id: 'j-gate-cgr', type: 'gate', label: 'Gate: 1 Key', x: 80, y: 84, gateCost: { KEY: 1 } },
      { id: 'j-hell-cycle', type: 'unlock', label: 'Hell Cycle & Chain (CGR)', x: 92, y: 92, unlockKind: 'equipment' },
    ],
    edges: [
      ['j-start', 'j-cap-carter'],
      ['j-start', 'j-shuri'],
      ['j-start', 'j-mighty-thor'],
      ['j-start', 'j-ironheart'],
      ['j-start', 'j-gate-doom'],
      ['j-gate-doom', 'mv-emperor-doom'],
      ['j-cap-carter', 'mv-maestro-start'],
      ['j-cap-carter', 'j-jeff'],
      ['mv-maestro-start', 'j-alchemax'],
      ['j-mighty-thor', 'mv-immortus'],
      ['j-ironheart', 'j-spidey-2099'],
      ['j-shuri', 'mv-klaw'],
      ['mv-klaw', 'j-gate-wakanda'],
      ['j-gate-wakanda', 'j-wakandans'],
      ['j-gate-wakanda', 'j-shuri-shield'],
      ['j-gate-wakanda', 'j-bp-shield'],
      ['j-ironheart', 'mv-cosmic-gr'],
      ['mv-cosmic-gr', 'j-gate-cgr'],
      ['j-gate-cgr', 'j-hell-cycle'],
    ],
  },

  AVENGERS_CENTER: {
    sectionId: 'AVENGERS_CENTER',
    startsUnlocked: true,
    nodes: [
      { id: 'a-start', type: 'start', label: 'Avengers [A]', x: 50, y: 36 },
      { id: 'a-iron-man', type: 'hero', label: 'Iron Man', x: 34, y: 24, heroArea: 'AVX', autoReward: { heroKeys: [{ key: 'IRON_MAN', area: 'AVX' }] } },
      { id: 'a-cap', type: 'hero', label: 'Captain America', x: 34, y: 40, heroArea: 'AVX', autoReward: { heroKeys: [{ key: 'CAPTAIN_AMERICA', area: 'AVX' }] } },
      { id: 'a-hulk', type: 'hero', label: 'Hulk', x: 66, y: 24, heroArea: 'AVX', autoReward: { heroKeys: [{ key: 'HULK', area: 'AVX' }] } },
      { id: 'a-widow', type: 'hero', label: 'Black Widow', x: 66, y: 40, heroArea: 'AVX', autoReward: { heroKeys: [{ key: 'BLACK_WIDOW', area: 'AVX' }] } },
      { id: 'mv-red-skull', type: 'villain', label: 'Red Skull', villainId: 'red-skull', stars: 3, x: 26, y: 58, autoReward: { tags: { KEY: 1, GEAR: 1 } } },
      { id: 'mv-ultron', type: 'villain', label: 'Ultron', villainId: 'ultron', stars: 3, x: 74, y: 58, autoReward: { tags: { KEY: 1, BRAIN: 1 } } },
      { id: 'mv-taskmaster', type: 'villain', label: 'Taskmaster', villainId: 'taskmaster', stars: 2, x: 50, y: 20, autoReward: { tags: { GEAR: 1 } } },
      { id: 'a-gate-thanos', type: 'gate', label: 'Gate: 3 Keys', x: 50, y: 68, gateCost: { KEY: 3 } },
      { id: 'mv-thanos', type: 'villain', label: 'Thanos (Infinity Gauntlet)', villainId: 'thanos', stars: 10, x: 50, y: 86, autoReward: { tags: { STAR: 1 }, portals: 1 } },
      { id: 'mv-doom', type: 'villain', label: 'Doctor Doom', villainId: 'doctor-doom', stars: 5, challenge: 'Takeover Challenge', x: 88, y: 28, autoReward: { tags: { KEY: 1, MAGIC: 1 } } },
      { id: 'mv-killmonger', type: 'villain', label: 'Killmonger', villainId: 'killmonger', stars: 3, x: 88, y: 70, autoReward: { tags: { KEY: 1, GEAR: 1 } } },
      { id: 'mv-kingpin', type: 'villain', label: 'Kingpin', villainId: 'kingpin', stars: 5, x: 14, y: 82, autoReward: { tags: { KEY: 1, BRAIN: 1 } } },
    ],
    edges: [
      ['a-start', 'a-iron-man'],
      ['a-start', 'a-cap'],
      ['a-start', 'a-hulk'],
      ['a-start', 'a-widow'],
      ['a-start', 'mv-taskmaster'],
      ['a-cap', 'mv-red-skull'],
      ['a-widow', 'mv-ultron'],
      ['mv-red-skull', 'a-gate-thanos'],
      ['mv-ultron', 'a-gate-thanos'],
      ['a-gate-thanos', 'mv-thanos'],
      ['a-hulk', 'mv-doom'],
      ['mv-ultron', 'mv-killmonger'],
      ['mv-red-skull', 'mv-kingpin'],
    ],
  },

  XMEN_CENTER: {
    sectionId: 'XMEN_CENTER',
    startsUnlocked: true,
    nodes: [
      { id: 'x-start', type: 'start', label: 'X-Men [X]', x: 50, y: 50 },
      { id: 'x-cyclops', type: 'hero', label: 'Cyclops', x: 34, y: 62, heroArea: 'AVX', autoReward: { heroKeys: [{ key: 'CYCLOPS', area: 'AVX' }] } },
      { id: 'x-jean', type: 'hero', label: 'Jean Grey', x: 34, y: 42, heroArea: 'AVX', autoReward: { heroKeys: [{ key: 'JEAN_GREY', area: 'AVX' }] } },
      { id: 'x-beast', type: 'hero', label: 'Beast', x: 50, y: 32, heroArea: 'AVX', autoReward: { heroKeys: [{ key: 'BEAST', area: 'AVX' }] } },
      { id: 'x-iceman', type: 'hero', label: 'Iceman', x: 66, y: 48, heroArea: 'AVX', autoReward: { heroKeys: [{ key: 'ICEMAN', area: 'AVX' }] } },
      { id: 'mv-juggernaut-x', type: 'villain', label: 'Juggernaut', villainId: 'juggernaut', stars: 4, x: 24, y: 82, autoReward: { tags: { KEY: 1 } } },
      { id: 'mv-sabretooth-x', type: 'villain', label: 'Sabretooth', villainId: 'sabretooth', stars: 3, challenge: 'Remove Single Wilds', x: 14, y: 52, autoReward: { tags: { KEY: 1 } } },
      { id: 'mv-magneto-x', type: 'villain', label: 'Magneto', villainId: 'magneto', stars: 5, challenge: 'Sentinel 3 Challenge', x: 50, y: 14, autoReward: { tags: { KEY: 1, BRAIN: 1 } } },
      { id: 'mv-sinister-x', type: 'villain', label: 'Mister Sinister', villainId: 'mister-sinister', stars: 5, x: 80, y: 30, autoReward: { tags: { DNA: 1, KEY: 1 } } },
      { id: 'mv-apocalypse-x', type: 'villain', label: 'Apocalypse (+ Horsemen)', villainId: 'apocalypse', stars: 6, x: 86, y: 14, autoReward: { tags: { STAR: 1, HOURGLASS: 1 } } },
      { id: 'mv-onslaught', type: 'villain', label: 'Onslaught', villainId: 'onslaught', stars: 6, x: 26, y: 16, autoReward: { tags: { STAR: 1, BRAIN: 1 } } },
    ],
    edges: [
      ['x-start', 'x-cyclops'],
      ['x-start', 'x-jean'],
      ['x-start', 'x-beast'],
      ['x-start', 'x-iceman'],
      ['x-cyclops', 'mv-juggernaut-x'],
      ['x-jean', 'mv-sabretooth-x'],
      ['x-beast', 'mv-magneto-x'],
      ['mv-magneto-x', 'mv-onslaught'],
      ['mv-magneto-x', 'mv-sinister-x'],
      ['mv-sinister-x', 'mv-apocalypse-x'],
    ],
  },
};

/**
 * Generates a connected Star-Gate graph for any outer Multiverse section that
 * doesn't have a hand-crafted layout yet, preserving Star Gate gating + villain rewards.
 */
export function buildFallbackSectionGraph(
  sectionId: string,
  villains: Array<{
    id: string;
    name: string;
    villainId?: string;
    stars: number;
    challenge?: string;
    rewards?: MegaverseTagKey[];
  }>,
  unlocks: string[],
): SectionGraph {
  const starGateId = `${sectionId.toLowerCase()}-star-gate`;
  const nodes: GraphNode[] = [
    {
      id: starGateId,
      type: 'gate',
      label: `Star Gate (${sectionId})`,
      x: 50,
      y: 14,
      gateCost: { STAR: 1 },
    },
  ];
  const edges: Array<[string, string]> = [];

  villains.forEach((v, idx) => {
    const cols = Math.min(3, villains.length);
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = cols === 1 ? 50 : 20 + (col * 60) / (cols - 1);
    const y = 38 + row * 28;
    const tags: Partial<Record<MegaverseTagKey, number>> = {};
    for (const r of v.rewards ?? []) {
      tags[r] = (tags[r] ?? 0) + 1;
    }
    nodes.push({
      id: v.id,
      type: 'villain',
      label: v.name,
      villainId: v.villainId,
      stars: v.stars,
      challenge: v.challenge,
      x,
      y,
      autoReward: { tags },
    });
    if (idx < cols) {
      edges.push([starGateId, v.id]);
    } else {
      edges.push([villains[idx - cols].id, v.id]);
    }
  });

  if (unlocks.length > 0 && villains.length > 0) {
    const gateId = `${sectionId.toLowerCase()}-unlock-gate`;
    nodes.push({
      id: gateId,
      type: 'gate',
      label: 'Gate: 1 Key',
      x: 50,
      y: 86,
      gateCost: { KEY: 1 },
    });
    edges.push([villains[villains.length - 1].id, gateId]);
    unlocks.slice(0, 4).forEach((u, i) => {
      const uid = `${sectionId.toLowerCase()}-unlock-${i}`;
      nodes.push({
        id: uid,
        type: 'unlock',
        label: u,
        x: 15 + i * 23,
        y: 95,
        unlockKind: 'team',
      });
      edges.push([gateId, uid]);
    });
  }

  return { sectionId, startsUnlocked: false, nodes, edges };
}
