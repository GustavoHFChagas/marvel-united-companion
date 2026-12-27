export interface VillainBggStat {
  /** Number of Henchman threats (H) */
  h: number;
  /** Number of Other non-Henchman threats (O) */
  o: number;
  /** 1 (Easiest) to 5 (Hardest) based on BGG mkgray difficulty */
  difficulty: 1 | 2 | 3 | 4 | 5;
  tags: string[];
}

export type HeroBuildProfile =
  | 'Ataque'
  | 'Save/Heroico'
  | 'Movimento'
  | 'Especial/Suporte'
  | 'Balanceado';

export type HeroTier = 'S' | 'A' | 'B';

export interface HeroBggStat {
  hasEquipment?: boolean;
  isMutant?: boolean;
  isF4?: boolean;
  isSpider?: boolean;
  tokenGiver?: boolean; // +TK
  tokenNeeder?: boolean; // -TK
  telepathy?: boolean;
  specialCount?: number;
  build?: HeroBuildProfile;
  tier?: HeroTier;
}

export const BUILD_BADGE_META: Record<
  HeroBuildProfile,
  { icon: string; color: string }
> = {
  Ataque: { icon: '👊', color: 'bg-red-500/20 text-red-300' },
  'Save/Heroico': { icon: '⭐', color: 'bg-amber-500/20 text-amber-300' },
  Movimento: { icon: '🏃', color: 'bg-emerald-500/20 text-emerald-300' },
  'Especial/Suporte': { icon: '✨', color: 'bg-purple-500/20 text-purple-300' },
  Balanceado: { icon: '⚖️', color: 'bg-sky-500/20 text-sky-300' },
};

export const VILLAIN_BGG_STATS: Record<string, VillainBggStat> = {
  'baron-zemo': { h: 5, o: 1, difficulty: 1, tags: ['FAQ'] },
  killmonger: { h: 6, o: 0, difficulty: 1, tags: ['FAQ'] },
  'doctor-octopus': { h: 3, o: 3, difficulty: 1, tags: ['S6', 'FAQ'] },
  ronan: { h: 6, o: 0, difficulty: 1, tags: [] },
  ultron: { h: 2, o: 4, difficulty: 1, tags: [] },
  venom: { h: 6, o: 0, difficulty: 2, tags: [] },
  loki: { h: 2, o: 4, difficulty: 2, tags: [] },
  'proxima-midnight': { h: 6, o: 0, difficulty: 2, tags: [] },
  'ebony-maw': { h: 6, o: 0, difficulty: 2, tags: [] },
  'black-dwarf': { h: 6, o: 0, difficulty: 2, tags: [] },
  'corvus-glaive': { h: 6, o: 0, difficulty: 2, tags: [] },
  bullseye: { h: 6, o: 0, difficulty: 2, tags: [] },
  modok: { h: 3, o: 3, difficulty: 2, tags: ['Flips Cards', 'FAQ'] },
  taskmaster: { h: 6, o: 0, difficulty: 2, tags: ['FAQ'] },
  'red-skull': { h: 3, o: 3, difficulty: 2, tags: ['FAQ'] },
  'kraven-the-hunter': { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  kraven: { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  kingpin: { h: 1, o: 5, difficulty: 3, tags: [] },
  rhino: { h: 6, o: 0, difficulty: 3, tags: ['S6', 'Flips Cards', 'FAQ'] },
  hela: { h: 1, o: 5, difficulty: 3, tags: ['FAQ'] },
  thanos: { h: 4, o: 2, difficulty: 4, tags: ['Specific Locations', 'Special Components', 'FAQ'] },
  mysterio: { h: 6, o: 0, difficulty: 3, tags: ['S6', 'Random Play'] },
  kang: { h: 6, o: 0, difficulty: 4, tags: ['NSV', 'FAQ'] },
  carnage: { h: 3, o: 3, difficulty: 4, tags: ['S6', 'FAQ'] },
  electro: { h: 6, o: 0, difficulty: 4, tags: ['S6', 'NSV'] },
  dormammu: { h: 6, o: 0, difficulty: 4, tags: [] },
  sandman: { h: 2, o: 4, difficulty: 4, tags: ['S6'] },
  vulture: { h: 2, o: 4, difficulty: 4, tags: ['S6'] },
  'green-goblin': { h: 3, o: 3, difficulty: 4, tags: ['S6', 'FAQ'] },
  'shadow-king': { h: 6, o: 0, difficulty: 1, tags: [] },
  sauron: { h: 6, o: 0, difficulty: 1, tags: ['Flips Cards'] },
  'omega-red': { h: 6, o: 0, difficulty: 1, tags: [] },
  'silver-samurai': { h: 6, o: 0, difficulty: 2, tags: [] },
  stryfe: { h: 6, o: 0, difficulty: 2, tags: [] },
  'super-skrull': { h: 6, o: 0, difficulty: 2, tags: [] },
  mastermind: { h: 6, o: 0, difficulty: 2, tags: [] },
  onslaught: { h: 6, o: 0, difficulty: 3, tags: ['Flips Cards'] },
  'sebastian-shaw': { h: 6, o: 0, difficulty: 3, tags: [] },
  sabretooth: { h: 6, o: 0, difficulty: 3, tags: ['Special Components'] },
  'mister-sinister': { h: 6, o: 0, difficulty: 3, tags: ['Special Components'] },
  deadpool: { h: 6, o: 0, difficulty: 4, tags: ['Special Components'] },
  nimrod: { h: 6, o: 0, difficulty: 4, tags: ['MULTI', 'Special Components'] },
  'dark-phoenix': { h: 6, o: 0, difficulty: 4, tags: ['Flips Cards'] },
  apocalypse: { h: 4, o: 0, difficulty: 5, tags: ['MULTI', 'Specific Locations'] },
  'doctor-doom': { h: 5, o: 0, difficulty: 4, tags: ['Specific Locations'] },
  juggernaut: { h: 6, o: 0, difficulty: 4, tags: [] },
  magneto: { h: 4, o: 2, difficulty: 5, tags: ['Special Components'] },
  mystique: { h: 4, o: 2, difficulty: 4, tags: ['Special Components'] },
  'emperor-doom': { h: 2, o: 4, difficulty: 3, tags: ['Special Components'] },
  immortus: { h: 5, o: 1, difficulty: 3, tags: [] },
  maestro: { h: 6, o: 0, difficulty: 3, tags: [] },
  klaw: { h: 6, o: 0, difficulty: 2, tags: [] },
  'cosmic-ghost-rider': { h: 6, o: 0, difficulty: 2, tags: [] },
  nemesis: { h: 6, o: 0, difficulty: 3, tags: [] },
  abomination: { h: 6, o: 0, difficulty: 2, tags: [] },
  'red-hulk': { h: 6, o: 0, difficulty: 3, tags: [] },
  titania: { h: 6, o: 0, difficulty: 2, tags: [] },
  maximus: { h: 4, o: 2, difficulty: 3, tags: [] },
  vulcan: { h: 6, o: 0, difficulty: 3, tags: [] },
  blastaar: { h: 6, o: 0, difficulty: 2, tags: ['Special Components'] },
  skrulls: { h: 6, o: 0, difficulty: 2, tags: ['Special Components'] },
  'queen-veranke': { h: 6, o: 0, difficulty: 3, tags: ['Special Components'] },
  'brood-queen': { h: 6, o: 0, difficulty: 3, tags: [] },
  deathbird: { h: 1, o: 5, difficulty: 3, tags: [] },
  gladiator: { h: 6, o: 0, difficulty: 3, tags: ['Special Components'] },
  'fin-fang-foom': { h: 6, o: 0, difficulty: 4, tags: ['Specific Locations'] },
  'crimson-dynamo': { h: 6, o: 0, difficulty: 4, tags: ['Special Components'] },
  'mole-man': { h: 6, o: 0, difficulty: 3, tags: [] },
  avalanche: { h: 6, o: 0, difficulty: 2, tags: [] },
  'white-widow': { h: 6, o: 0, difficulty: 2, tags: [] },
  'superior-spider-man': { h: 6, o: 0, difficulty: 3, tags: [] },
  gorr: { h: 6, o: 0, difficulty: 4, tags: [] },
  wrecker: { h: 6, o: 0, difficulty: 4, tags: ['MULTI'] },
  ares: { h: 6, o: 0, difficulty: 3, tags: [] },
  'iron-patriot': { h: 6, o: 0, difficulty: 3, tags: ['Special Components'] },
  'the-void': { h: 6, o: 0, difficulty: 4, tags: ['Special Components'] },
  callisto: { h: 3, o: 3, difficulty: 2, tags: [] },
  crossbones: { h: 6, o: 0, difficulty: 2, tags: [] },
  'us-agent': { h: 6, o: 0, difficulty: 2, tags: [] },
  darkchild: { h: 6, o: 0, difficulty: 3, tags: ['Specific Locations'] },
  'scarlet-witch': { h: 6, o: 0, difficulty: 3, tags: [] },
  'agatha-harkness': { h: 6, o: 0, difficulty: 2, tags: ['Special Components'] },
  annihilus: { h: 4, o: 2, difficulty: 3, tags: ['Specific Locations'] },
  galactus: { h: 6, o: 2, difficulty: 5, tags: ['MULTI', 'Specific Locations', 'Special Components'] },
  firelord: { h: 6, o: 0, difficulty: 3, tags: ['Special Components'] },
  'air-walker': { h: 6, o: 0, difficulty: 2, tags: [] },
  terrax: { h: 6, o: 0, difficulty: 3, tags: [] },
  knull: { h: 8, o: 2, difficulty: 5, tags: ['6P', 'FAQ', 'Special Components'] },
  'high-evolutionary': { h: 1, o: 11, difficulty: 4, tags: [] },
  enchantress: { h: 10, o: 0, difficulty: 4, tags: ['Special Components'] },
  'dark-beast': { h: 3, o: 3, difficulty: 3, tags: ['Special Components'] },
  'dark-avengers': { h: 3, o: 3, difficulty: 3, tags: ['Special Components'] },
  'world-breaker-hulk': { h: 6, o: 0, difficulty: 5, tags: ['Special Components'] },
  morlun: { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  spot: { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  shriek: { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  scream: { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  morbius: { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  lizard: { h: 6, o: 0, difficulty: 3, tags: ['S6', 'Special Components'] },
  hobgoblin: { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  doppelganger: { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  demogoblin: { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  scorpion: { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  shocker: { h: 6, o: 0, difficulty: 3, tags: ['S6'] },
  chameleon: { h: 6, o: 0, difficulty: 2, tags: ['S6'] },
  namor: { h: 6, o: 0, difficulty: 3, tags: ['Special Components'] },
  colossus: { h: 6, o: 0, difficulty: 3, tags: ['Special Components'] },
  magik: { h: 2, o: 4, difficulty: 3, tags: ['Special Components'] },
  'emma-frost': { h: 4, o: 2, difficulty: 3, tags: ['Special Components'] },
  cyclops: { h: 6, o: 0, difficulty: 3, tags: ['Special Components'] },
};

export const HERO_BGG_STATS: Record<string, HeroBggStat> = {
  'ant-man': { hasEquipment: true, isF4: true, build: 'Movimento', tier: 'A' },
  'black-widow': { hasEquipment: true, build: 'Save/Heroico', tier: 'A' },
  'captain-america': { hasEquipment: true, tokenGiver: true, build: 'Especial/Suporte', tier: 'S' },
  'iron-man': { hasEquipment: true, tokenGiver: true, build: 'Balanceado', tier: 'S' },
  hulk: { isF4: true, build: 'Ataque', tier: 'S' },
  'captain-marvel': { build: 'Ataque', tier: 'A' },
  wasp: { hasEquipment: true, build: 'Movimento', tier: 'A' },
  'winter-soldier': { build: 'Ataque', tier: 'A' },
  falcon: { build: 'Movimento', tier: 'B' },
  'ghost-spider': { hasEquipment: true, build: 'Movimento', tier: 'A' },
  'miles-morales': { hasEquipment: true, build: 'Movimento', tier: 'S' },
  'spider-man': { hasEquipment: true, isF4: true, isSpider: true, build: 'Movimento', tier: 'S' },
  'spider-ham': { hasEquipment: true, isSpider: true, build: 'Especial/Suporte', tier: 'A' },
  gamora: { hasEquipment: true, tokenNeeder: true, build: 'Ataque', tier: 'A' },
  groot: { specialCount: 10, build: 'Especial/Suporte', tier: 'A' },
  rocket: { build: 'Ataque', tier: 'A' },
  'star-lord': { hasEquipment: true, tokenGiver: true, build: 'Especial/Suporte', tier: 'S' },
  'beta-ray-bill': { hasEquipment: true, build: 'Ataque', tier: 'S' },
  thor: { hasEquipment: true, build: 'Ataque', tier: 'S' },
  valkyrie: { build: 'Ataque', tier: 'A' },
  'black-panther': { hasEquipment: true, isF4: true, build: 'Balanceado', tier: 'S' },
  shuri: { tokenGiver: true, build: 'Save/Heroico', tier: 'A' },
  'black-panther-shuri': { hasEquipment: true, tokenGiver: true, build: 'Balanceado', tier: 'S' },
  'black-cat': { specialCount: 6, build: 'Especial/Suporte', tier: 'A' },
  blade: { hasEquipment: true, build: 'Ataque', tier: 'A' },
  daredevil: { hasEquipment: true, build: 'Ataque', tier: 'A' },
  'doctor-strange': { specialCount: 5, build: 'Especial/Suporte', tier: 'S' },
  elektra: { hasEquipment: true, build: 'Ataque', tier: 'A' },
  'ghost-rider': { hasEquipment: true, isF4: true, build: 'Ataque', tier: 'A' },
  hawkeye: { hasEquipment: true, build: 'Save/Heroico', tier: 'A' },
  'luke-cage': { isF4: true, build: 'Ataque', tier: 'A' },
  mockingbird: { hasEquipment: true, build: 'Balanceado', tier: 'A' },
  'moon-knight': { hasEquipment: true, build: 'Ataque', tier: 'A' },
  'nick-fury': { hasEquipment: true, build: 'Especial/Suporte', tier: 'S' },
  okoye: { hasEquipment: true, build: 'Ataque', tier: 'A' },
  'scarlet-witch': { hasEquipment: true, build: 'Especial/Suporte', tier: 'S' },
  'shang-chi': { hasEquipment: true, build: 'Ataque', tier: 'S' },
  'she-hulk': { isF4: true, specialCount: 4, build: 'Ataque', tier: 'A' },
  'spider-man-2099': { hasEquipment: true, isSpider: true, build: 'Movimento', tier: 'A' },
  vision: { hasEquipment: true, build: 'Balanceado', tier: 'A' },
  'war-machine': { hasEquipment: true, build: 'Ataque', tier: 'A' },
  beast: { isMutant: true, build: 'Save/Heroico', tier: 'A' },
  cyclops: { hasEquipment: true, isMutant: true, tokenGiver: true, build: 'Especial/Suporte', tier: 'S' },
  'jean-grey': { isMutant: true, telepathy: true, build: 'Save/Heroico', tier: 'S' },
  magneto: { hasEquipment: true, isMutant: true, build: 'Balanceado', tier: 'S' },
  mystique: { isMutant: true, build: 'Movimento', tier: 'A' },
  'professor-x': { isMutant: true, telepathy: true, specialCount: 6, build: 'Especial/Suporte', tier: 'S' },
  storm: { isMutant: true, isF4: true, build: 'Movimento', tier: 'S' },
  wolverine: { isMutant: true, isF4: true, build: 'Ataque', tier: 'S' },
  angel: { isMutant: true, tokenGiver: true, build: 'Movimento', tier: 'A' },
  gambit: { hasEquipment: true, isMutant: true, build: 'Balanceado', tier: 'A' },
  psylocke: { isMutant: true, telepathy: true, build: 'Ataque', tier: 'A' },
  rogue: { isMutant: true, build: 'Especial/Suporte', tier: 'S' },
  'bob-agent-of-hydra': { tokenGiver: true, specialCount: 7, build: 'Especial/Suporte', tier: 'B' },
  'human-torch': { isF4: true, build: 'Ataque', tier: 'A' },
  'invisible-woman': { isF4: true, build: 'Save/Heroico', tier: 'S' },
  'mister-fantastic': { isF4: true, build: 'Save/Heroico', tier: 'S' },
  'the-thing': { isF4: true, build: 'Ataque', tier: 'A' },
  'captain-carter': { hasEquipment: true, tokenGiver: true, build: 'Balanceado', tier: 'S' },
  loki: { hasEquipment: true, specialCount: 3, build: 'Especial/Suporte', tier: 'A' },
  'mighty-thor': { hasEquipment: true, build: 'Ataque', tier: 'S' },
  ironheart: { tokenGiver: true, build: 'Save/Heroico', tier: 'A' },
  'cosmic-ghost-rider': { hasEquipment: true, build: 'Ataque', tier: 'S' },
  'black-bolt': { specialCount: 6, build: 'Ataque', tier: 'S' },
  medusa: { isF4: true, specialCount: 6, build: 'Balanceado', tier: 'A' },
  crystal: { isF4: true, specialCount: 6, build: 'Save/Heroico', tier: 'A' },
  'x-man': { isMutant: true, telepathy: true, specialCount: 14, build: 'Especial/Suporte', tier: 'S' },
  'captain-america-classic': { hasEquipment: true, tokenGiver: true, build: 'Especial/Suporte', tier: 'S' },
  'iron-man-civil-war': { hasEquipment: true, tokenGiver: true, build: 'Balanceado', tier: 'S' },
  'kate-bishop': { hasEquipment: true, build: 'Save/Heroico', tier: 'A' },
  yellowjacket: { hasEquipment: true, build: 'Ataque', tier: 'A' },
  hulkling: { hasEquipment: true, build: 'Balanceado', tier: 'A' },
  'iron-spider': { hasEquipment: true, isF4: true, build: 'Balanceado', tier: 'A' },
  moondragon: { telepathy: true, tokenGiver: true, specialCount: 5, build: 'Especial/Suporte', tier: 'A' },
};

export function getVillainBggStat(id: string): VillainBggStat | null {
  return VILLAIN_BGG_STATS[id] ?? null;
}

export function getHeroBggStat(id: string): HeroBggStat {
  return (
    HERO_BGG_STATS[id] ?? {
      build: 'Balanceado',
      tier: 'A',
    }
  );
}
