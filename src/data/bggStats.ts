export interface VillainBggStat {
  /** Number of Henchman threats (H) */
  h: number;
  /** Number of Other non-Henchman threats (O) */
  o: number;
  /** 1 (Easiest) to 5 (Hardest) based on BGG mkgray difficulty */
  difficulty: 1 | 2 | 3 | 4 | 5;
  tags: string[];
}

export interface HeroBggStat {
  hasEquipment?: boolean;
  isMutant?: boolean;
  isF4?: boolean;
  isSpider?: boolean;
  tokenGiver?: boolean; // +TK
  tokenNeeder?: boolean; // -TK
  telepathy?: boolean;
  specialCount?: number;
}

export const VILLAIN_BGG_STATS: Record<string, VillainBggStat> = {
  'baron-zemo': { h: 5, o: 1, difficulty: 1, tags: ['FAQ'] },
  'killmonger': { h: 6, o: 0, difficulty: 1, tags: ['FAQ'] },
  'doctor-octopus': { h: 3, o: 3, difficulty: 1, tags: ['S6', 'FAQ'] },
  'ronan': { h: 6, o: 0, difficulty: 1, tags: [] },
  'ultron': { h: 2, o: 4, difficulty: 1, tags: [] },
  'venom': { h: 6, o: 0, difficulty: 2, tags: [] },
  'loki': { h: 2, o: 4, difficulty: 2, tags: [] },
  'proxima-midnight': { h: 6, o: 0, difficulty: 2, tags: [] },
  'ebony-maw': { h: 6, o: 0, difficulty: 2, tags: [] },
  'black-dwarf': { h: 6, o: 0, difficulty: 2, tags: [] },
  'corvus-glaive': { h: 6, o: 0, difficulty: 2, tags: [] },
  'bullseye': { h: 6, o: 0, difficulty: 2, tags: [] },
  'modok': { h: 3, o: 3, difficulty: 2, tags: ['Flips Cards', 'FAQ'] },
  'taskmaster': { h: 6, o: 0, difficulty: 2, tags: ['FAQ'] },
  'red-skull': { h: 3, o: 3, difficulty: 2, tags: ['FAQ'] },
  'kraven-the-hunter': { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  'kingpin': { h: 1, o: 5, difficulty: 3, tags: [] },
  'rhino': { h: 6, o: 0, difficulty: 3, tags: ['S6', 'Flips Cards', 'FAQ'] },
  'hela': { h: 1, o: 5, difficulty: 3, tags: ['FAQ'] },
  'thanos': { h: 4, o: 2, difficulty: 4, tags: ['Specific Locations', 'Special Components', 'FAQ'] },
  'mysterio': { h: 6, o: 0, difficulty: 3, tags: ['S6', 'Random Play'] },
  'kang': { h: 6, o: 0, difficulty: 4, tags: ['NSV', 'FAQ'] },
  'carnage': { h: 3, o: 3, difficulty: 4, tags: ['S6', 'FAQ'] },
  'electro': { h: 6, o: 0, difficulty: 4, tags: ['S6', 'NSV'] },
  'dormammu': { h: 6, o: 0, difficulty: 4, tags: [] },
  'sandman': { h: 2, o: 4, difficulty: 4, tags: ['S6'] },
  'vulture': { h: 2, o: 4, difficulty: 4, tags: ['S6'] },
  'green-goblin': { h: 3, o: 3, difficulty: 4, tags: ['S6', 'FAQ'] },
  'shadow-king': { h: 6, o: 0, difficulty: 1, tags: [] },
  'sauron': { h: 6, o: 0, difficulty: 1, tags: ['Flips Cards'] },
  'omega-red': { h: 6, o: 0, difficulty: 1, tags: [] },
  'silver-samurai': { h: 6, o: 0, difficulty: 2, tags: [] },
  'stryfe': { h: 6, o: 0, difficulty: 2, tags: [] },
  'super-skrull': { h: 6, o: 0, difficulty: 2, tags: [] },
  'mastermind': { h: 6, o: 0, difficulty: 2, tags: [] },
  'onslaught': { h: 6, o: 0, difficulty: 3, tags: ['Flips Cards'] },
  'sebastian-shaw': { h: 6, o: 0, difficulty: 3, tags: [] },
  'sabretooth': { h: 6, o: 0, difficulty: 3, tags: ['Special Components'] },
  'mister-sinister': { h: 6, o: 0, difficulty: 3, tags: ['Special Components'] },
  'deadpool': { h: 6, o: 0, difficulty: 4, tags: ['Special Components'] },
  'nimrod': { h: 6, o: 0, difficulty: 4, tags: ['MULTI', 'Special Components'] },
  'dark-phoenix': { h: 6, o: 0, difficulty: 4, tags: ['Flips Cards'] },
  'apocalypse': { h: 4, o: 0, difficulty: 5, tags: ['MULTI', 'Specific Locations'] },
  'doctor-doom': { h: 5, o: 0, difficulty: 4, tags: ['Specific Locations'] },
  'juggernaut': { h: 6, o: 0, difficulty: 4, tags: [] },
  'magneto': { h: 4, o: 2, difficulty: 5, tags: ['Special Components'] },
  'mystique': { h: 4, o: 2, difficulty: 4, tags: ['Special Components'] },
  'emperor-doom': { h: 2, o: 4, difficulty: 3, tags: ['Special Components'] },
  'immortus': { h: 5, o: 1, difficulty: 3, tags: [] },
  'annihilus': { h: 4, o: 2, difficulty: 3, tags: ['Specific Locations'] },
  'galactus': { h: 6, o: 2, difficulty: 5, tags: ['MULTI', 'Specific Locations', 'Special Components'] },
  'knull': { h: 8, o: 2, difficulty: 5, tags: ['6P', 'FAQ', 'Special Components'] },
  'high-evolutionary': { h: 1, o: 11, difficulty: 4, tags: [] },
  'enchantress': { h: 10, o: 0, difficulty: 4, tags: ['Special Components'] },
  'dark-beast': { h: 3, o: 3, difficulty: 3, tags: ['Special Components'] },
  'dark-avengers': { h: 3, o: 3, difficulty: 3, tags: ['Special Components'] },
  'world-breaker-hulk': { h: 6, o: 0, difficulty: 5, tags: ['Special Components'] },
  'morlun': { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  'spot': { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  'shriek': { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  'scream': { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  'morbius': { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  'lizard': { h: 6, o: 0, difficulty: 3, tags: ['S6', 'Special Components'] },
  'hobgoblin': { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
};

export const HERO_BGG_STATS: Record<string, HeroBggStat> = {
  'ant-man': { hasEquipment: true, isF4: true },
  'black-widow': { hasEquipment: true },
  'captain-america': { hasEquipment: true, tokenGiver: true },
  'iron-man': { hasEquipment: true, tokenGiver: true },
  'hulk': { isF4: true },
  'wasp': { hasEquipment: true },
  'ghost-spider': { hasEquipment: true },
  'miles-morales': { hasEquipment: true },
  'spider-man': { hasEquipment: true, isF4: true, isSpider: true },
  'spider-ham': { hasEquipment: true, isSpider: true },
  'gamora': { hasEquipment: true, tokenNeeder: true },
  'groot': { specialCount: 10 },
  'star-lord': { hasEquipment: true, tokenGiver: true },
  'beta-ray-bill': { hasEquipment: true },
  'thor': { hasEquipment: true },
  'black-panther': { hasEquipment: true, isF4: true },
  'shuri': { tokenGiver: true },
  'black-panther-shuri': { hasEquipment: true, tokenGiver: true },
  'black-cat': { specialCount: 6 },
  'blade': { hasEquipment: true },
  'daredevil': { hasEquipment: true },
  'doctor-strange': { specialCount: 5 },
  'elektra': { hasEquipment: true },
  'ghost-rider': { hasEquipment: true, isF4: true },
  'hawkeye': { hasEquipment: true },
  'luke-cage': { isF4: true },
  'mockingbird': { hasEquipment: true },
  'moon-knight': { hasEquipment: true },
  'nick-fury': { hasEquipment: true },
  'okoye': { hasEquipment: true },
  'scarlet-witch': { hasEquipment: true },
  'shang-chi': { hasEquipment: true },
  'she-hulk': { isF4: true, specialCount: 4 },
  'spider-man-2099': { hasEquipment: true, isSpider: true },
  'vision': { hasEquipment: true },
  'war-machine': { hasEquipment: true },
  'beast': { isMutant: true },
  'cyclops': { hasEquipment: true, isMutant: true, tokenGiver: true },
  'jean-grey': { isMutant: true, telepathy: true },
  'magneto': { hasEquipment: true, isMutant: true },
  'mystique': { isMutant: true },
  'professor-x': { isMutant: true, telepathy: true, specialCount: 6 },
  'storm': { isMutant: true, isF4: true },
  'wolverine': { isMutant: true, isF4: true },
  'angel': { isMutant: true, tokenGiver: true },
  'gambit': { hasEquipment: true, isMutant: true },
  'psylocke': { isMutant: true, telepathy: true },
  'rogue': { isMutant: true },
  'bob-agent-of-hydra': { tokenGiver: true, specialCount: 7 },
  'human-torch': { isF4: true },
  'invisible-woman': { isF4: true },
  'mister-fantastic': { isF4: true },
  'the-thing': { isF4: true },
  'captain-carter': { hasEquipment: true, tokenGiver: true },
  'loki': { hasEquipment: true, specialCount: 3 },
  'mighty-thor': { hasEquipment: true },
  'ironheart': { tokenGiver: true },
  'cosmic-ghost-rider': { hasEquipment: true },
  'black-bolt': { specialCount: 6 },
  'medusa': { isF4: true, specialCount: 6 },
  'crystal': { isF4: true, specialCount: 6 },
  'x-man': { isMutant: true, telepathy: true, specialCount: 14 },
  'captain-america-classic': { hasEquipment: true, tokenGiver: true },
  'iron-man-civil-war': { hasEquipment: true, tokenGiver: true },
  'kate-bishop': { hasEquipment: true },
  'yellowjacket': { hasEquipment: true },
  'hulkling': { hasEquipment: true },
  'iron-spider': { hasEquipment: true, isF4: true },
  'moondragon': { telepathy: true, tokenGiver: true, specialCount: 5 },
};

export function getVillainBggStat(id: string): VillainBggStat | null {
  return VILLAIN_BGG_STATS[id] ?? null;
}

export function getHeroBggStat(id: string): HeroBggStat | null {
  return HERO_BGG_STATS[id] ?? null;
}
