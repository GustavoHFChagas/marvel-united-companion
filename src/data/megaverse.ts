export type MegaverseTagKey =
  | 'BOLT'
  | 'BRAIN'
  | 'CHIMI'
  | 'CHOICE'
  | 'DNA'
  | 'EYE'
  | 'FLAG'
  | 'GEAR'
  | 'HOURGLASS'
  | 'KEY'
  | 'MAGIC'
  | 'MAPLE'
  | 'PLANET'
  | 'PUZZLE'
  | 'STAR'
  | 'SPARKLE';

export const MEGAVERSE_TAG_META: Record<
  MegaverseTagKey,
  { icon: string; label: string; color: string }
> = {
  KEY: { icon: '🔑', label: 'Key', color: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
  GEAR: { icon: '⚙️', label: 'Gear', color: 'bg-sky-500/20 text-sky-300 border-sky-500/40' },
  BRAIN: { icon: '🧠', label: 'Brain', color: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' },
  BOLT: { icon: '⚡', label: 'Bolt', color: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40' },
  DNA: { icon: '🧬', label: 'DNA', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
  HOURGLASS: { icon: '⏳', label: 'Time', color: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40' },
  MAGIC: { icon: '🔥', label: 'Magic', color: 'bg-orange-500/20 text-orange-300 border-orange-500/40' },
  PLANET: { icon: '🪐', label: 'Planet', color: 'bg-purple-500/20 text-purple-300 border-purple-500/40' },
  EYE: { icon: '👁️', label: 'Eye', color: 'bg-blue-500/20 text-blue-300 border-blue-500/40' },
  FLAG: { icon: '🚩', label: 'Flag', color: 'bg-rose-500/20 text-rose-300 border-rose-500/40' },
  MAPLE: { icon: '🍁', label: 'Maple', color: 'bg-red-500/20 text-red-300 border-red-500/40' },
  STAR: { icon: '⭐', label: 'Star', color: 'bg-amber-400/20 text-amber-200 border-amber-400/50' },
  SPARKLE: { icon: '✨', label: 'Cosmic', color: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/40' },
  CHIMI: { icon: '🌮', label: 'Chimi', color: 'bg-pink-500/20 text-pink-300 border-pink-500/40' },
  CHOICE: { icon: '❓', label: 'Choice', color: 'bg-slate-700/60 text-slate-200 border-slate-500/40' },
  PUZZLE: { icon: '🧩', label: 'Puzzle', color: 'bg-teal-500/20 text-teal-300 border-teal-500/40' },
};

export interface MegaverseVillainNode {
  id: string;
  name: string;
  villainId?: string;
  stars: number;
  challenge?: string;
  rewards?: MegaverseTagKey[];
}

export interface MegaverseSection {
  id: string;
  name: string;
  subtitle: string;
  themeColor: string;
  /** Position on the 5x4 visual Megaverse mini-map */
  gridPos: { col: number; row: number; colSpan?: number };
  hasPortal?: boolean;
  connectedTo: string[];
  villains: MegaverseVillainNode[];
  unlocks: string[];
}

export interface MegaverseSave {
  tags: Record<string, number>;
  actionTokens: Record<string, number>;
  heroes: Record<
    string,
    { dead: boolean; crossover: boolean; cooldown: number; area: string }
  >;
  equipment: Record<string, string[]>;
  teams: string[];
  pets: string[];
  misc: string[];
  specialRewards: Record<string, number>;
  infinityStones: string[];
  completedBtns: string[];
  connectedPaths: string[];
  achievements: Record<string, boolean>;
  counts: Record<string, number>;
}

export const DEFAULT_MEGAVERSE_SAVE: MegaverseSave = {
  tags: {
    BOLT: 0, BRAIN: 0, CHIMI: 0, CHOICE: 0, DNA: 0, EYE: 0, FLAG: 0, GEAR: 0,
    HOURGLASS: 0, KEY: 0, MAGIC: 0, MAPLE: 0, PLANET: 0, PUZZLE: 0, STAR: 0, SPARKLE: 0,
  },
  actionTokens: { MOVE: 0, FIGHT: 0, HEROIC: 0, WILD: 0 },
  heroes: {
    BLACK_PANTHER_SHURI: { dead: false, crossover: false, cooldown: 0, area: 'MULTIVERSE' },
    CAPTAIN_CARTER: { dead: false, crossover: false, cooldown: 0, area: 'MULTIVERSE' },
    IRONHEART: { dead: false, crossover: false, cooldown: 0, area: 'MULTIVERSE' },
    MIGHTY_THOR: { dead: false, crossover: false, cooldown: 0, area: 'MULTIVERSE' },
  },
  equipment: { GENERIC: [] },
  teams: [],
  pets: [],
  misc: [],
  specialRewards: {
    DANGER_ROOM: 0, CAMP_HAMMOND: 0, RECOVER: 0, RECOVER_F4: 0,
    TRADE: 0, MKRAAN_CRYSTAL: 0, PORTAL: 2,
  },
  infinityStones: [],
  completedBtns: [],
  connectedPaths: ['JOURNEY_GROUP_1'],
  achievements: {},
  counts: { bolts: 0, portals: 0, stars: 0, collector_items: 0, maple: 0 },
};

export const MEGAVERSE_SECTIONS: MegaverseSection[] = [
  {
    id: 'CHARIOT',
    name: 'Chariot (AoA)',
    subtitle: 'Age of Apocalypse',
    themeColor: 'from-purple-950/70 to-slate-900 border-purple-500/50',
    gridPos: { col: 2, row: 1 },
    hasPortal: true,
    connectedTo: ['XMEN_CENTER', 'FINALITY'],
    villains: [
      { id: 'mv-apocalypse-aoa', name: 'Apocalypse (AoA)', villainId: 'apocalypse', stars: 7, rewards: ['STAR', 'KEY', 'DNA', 'HOURGLASS'] },
      { id: 'mv-nemesis', name: 'Nemesis', villainId: 'nemesis', stars: 4, rewards: ['KEY', 'DNA'] },
      { id: 'mv-dark-beast', name: 'Dark Beast', villainId: 'dark-beast', stars: 5, rewards: ['KEY', 'BRAIN', 'DNA'] },
      { id: 'mv-shaw-aoa', name: 'Sebastian Shaw', villainId: 'sebastian-shaw', stars: 3, rewards: ['KEY', 'MAGIC'] },
      { id: 'mv-omega-aoa', name: 'Omega Red', villainId: 'omega-red', stars: 3, rewards: ['KEY', 'GEAR'] },
    ],
    unlocks: ['Magneto (AoA)', 'X-Man', 'Blink', 'Morph', 'Sabretooth & Wildchild', 'Lockheed', 'Resistance Team'],
  },
  {
    id: 'FINALITY',
    name: 'Finality (Galactus)',
    subtitle: 'Coming of Galactus',
    themeColor: 'from-fuchsia-950/70 to-slate-900 border-fuchsia-500/50',
    gridPos: { col: 3, row: 1 },
    hasPortal: true,
    connectedTo: ['CHARIOT', 'EXILE', 'XMEN_CENTER'],
    villains: [
      { id: 'mv-galactus', name: 'The Coming of Galactus', villainId: 'galactus', stars: 12, rewards: ['STAR', 'SPARKLE', 'KEY'] },
      { id: 'mv-heralds-1', name: 'Heralds of Galactus', villainId: 'firelord', stars: 7, rewards: ['KEY', 'SPARKLE'] },
      { id: 'mv-heralds-mod', name: 'Modular Heralds', villainId: 'terrax', stars: 7, challenge: 'Modular Heralds', rewards: ['KEY', 'SPARKLE'] },
      { id: 'mv-firelord', name: 'Firelord', villainId: 'firelord', stars: 3, rewards: ['SPARKLE'] },
      { id: 'mv-airwalker', name: 'Air-Walker', villainId: 'air-walker', stars: 3, rewards: ['SPARKLE'] },
      { id: 'mv-terrax', name: 'Terrax', villainId: 'terrax', stars: 3, rewards: ['KEY'] },
      { id: 'mv-nova', name: 'Nova (Frankie Raye)', villainId: 'nova', stars: 3, rewards: ['SPARKLE'] },
    ],
    unlocks: ['Silver Surfer', 'Nova (Frankie Raye)'],
  },
  {
    id: 'EXILE',
    name: 'Exile (WWH)',
    subtitle: 'World War Hulk',
    themeColor: 'from-emerald-950/70 to-slate-900 border-emerald-500/50',
    gridPos: { col: 4, row: 1 },
    hasPortal: true,
    connectedTo: ['FINALITY', 'XMEN_CENTER'],
    villains: [
      { id: 'mv-wwh-1', name: 'Hulk World Breaker (1)', villainId: 'world-breaker-hulk', stars: 6, challenge: 'Complications Challenge', rewards: ['STAR', 'GEAR', 'PLANET'] },
      { id: 'mv-wwh-2', name: 'Hulk World Breaker (2)', villainId: 'world-breaker-hulk', stars: 6, rewards: ['STAR', 'PLANET'] },
      { id: 'mv-maestro-exile', name: 'Maestro', villainId: 'maestro', stars: 3, challenge: 'Plan B Challenge', rewards: ['KEY', 'GEAR'] },
      { id: 'mv-abomination', name: 'Abomination', villainId: 'abomination', stars: 3, rewards: ['KEY'] },
      { id: 'mv-redhulk-exile', name: 'Red Hulk', villainId: 'red-hulk', stars: 3, rewards: ['KEY', 'GEAR'] },
      { id: 'mv-titania', name: 'Titania', villainId: 'titania', stars: 3, rewards: ['KEY'] },
    ],
    unlocks: ['Gladiator Hulk', 'Hulkbuster', 'Hercules', 'Doc Samson', 'Grey Hulk', 'Illuminati Team'],
  },
  {
    id: 'MIST',
    name: 'Mist (Inhumans)',
    subtitle: 'War of Kings / Attilan',
    themeColor: 'from-cyan-950/70 to-slate-900 border-cyan-500/50',
    gridPos: { col: 1, row: 2 },
    hasPortal: true,
    connectedTo: ['GALAXY', 'XMEN_CENTER'],
    villains: [
      { id: 'mv-maximus', name: 'Maximus', villainId: 'maximus', stars: 4, rewards: ['KEY', 'BRAIN'] },
      { id: 'mv-ronan-mist', name: 'Ronan the Accuser', villainId: 'ronan', stars: 4, rewards: ['KEY', 'BOLT'] },
      { id: 'mv-vulcan-mist', name: 'Vulcan', villainId: 'vulcan', stars: 4, challenge: 'Plan B Challenge', rewards: ['KEY', 'BOLT'] },
      { id: 'mv-blastaar-mist', name: 'Blastaar', villainId: 'blastaar', stars: 3, challenge: 'Complications Challenge', rewards: ['KEY', 'STAR'] },
    ],
    unlocks: ['Black Bolt', 'Medusa', 'Crystal', 'Gorgon', 'Karnak', 'Triton', 'Lockjaw', 'Inhumans Team'],
  },
  {
    id: 'XMEN_CENTER',
    name: 'X-Men Center',
    subtitle: 'Instituto Xavier, Fênix & Apocalipse',
    themeColor: 'from-blue-950/80 to-slate-900 border-amber-400/60',
    gridPos: { col: 2, row: 2, colSpan: 3 },
    hasPortal: true,
    connectedTo: ['CHARIOT', 'FINALITY', 'EXILE', 'MIST', 'STARS', 'AVENGERS_CENTER'],
    villains: [
      { id: 'mv-dark-phoenix', name: 'Dark Phoenix (Phoenix Five)', villainId: 'dark-phoenix', stars: 7, rewards: ['STAR', 'MAGIC'] },
      { id: 'mv-onslaught', name: 'Onslaught', villainId: 'onslaught', stars: 6, rewards: ['STAR', 'KEY', 'BRAIN'] },
      { id: 'mv-sentinels', name: 'Sentinels + Nimrod', villainId: 'nimrod', stars: 5, rewards: ['KEY', 'GEAR'] },
      { id: 'mv-apocalypse-x', name: 'Apocalypse (+ Horsemen)', villainId: 'apocalypse', stars: 6, rewards: ['STAR', 'KEY', 'HOURGLASS'] },
      { id: 'mv-sinister-x', name: 'Mister Sinister', villainId: 'mister-sinister', stars: 5, rewards: ['DNA', 'KEY'] },
      { id: 'mv-magneto-x', name: 'Magneto', villainId: 'magneto', stars: 5, challenge: 'Sentinel 3 Challenge', rewards: ['KEY', 'BRAIN'] },
      { id: 'mv-juggernaut-x', name: 'Juggernaut', villainId: 'juggernaut', stars: 4, rewards: ['KEY'] },
      { id: 'mv-sabretooth-x', name: 'Sabretooth', villainId: 'sabretooth', stars: 3, challenge: 'Remove Single Wilds', rewards: ['KEY'] },
    ],
    unlocks: ['Cyclops', 'Jean Grey', 'Wolverine', 'Storm', 'Beast', 'Professor X', 'Iceman', 'Gambit', 'Rogue', 'X-Men Team'],
  },
  {
    id: 'STARS',
    name: "Stars (Shi'ar)",
    subtitle: "Shi'ar & High Evolutionary",
    themeColor: 'from-indigo-950/70 to-slate-900 border-indigo-400/50',
    gridPos: { col: 5, row: 2 },
    hasPortal: true,
    connectedTo: ['XMEN_CENTER', 'FLAME'],
    villains: [
      { id: 'mv-high-evo', name: 'High Evolutionary', villainId: 'high-evolutionary', stars: 5, rewards: ['STAR', 'DNA', 'KEY'] },
      { id: 'mv-brood-queen', name: 'Brood Queen', villainId: 'brood-queen', stars: 5, rewards: ['KEY', 'DNA'] },
      { id: 'mv-deathbird', name: 'Deathbird', villainId: 'deathbird', stars: 5, challenge: 'Complications Challenge', rewards: ['KEY', 'STAR'] },
      { id: 'mv-vulcan-stars', name: 'Vulcan', villainId: 'vulcan', stars: 3, rewards: ['KEY', 'GEAR'] },
      { id: 'mv-gladiator', name: 'Gladiator', villainId: 'gladiator', stars: 3, rewards: ['KEY', 'GEAR'] },
    ],
    unlocks: ["Ch'od", 'Corsair', 'Hepzibah', 'Raza', 'Lilandra', 'Starjammers Team'],
  },
  {
    id: 'GALAXY',
    name: 'Galaxy (Annihilation)',
    subtitle: 'Annihilus, Skrulls & Collector',
    themeColor: 'from-violet-950/70 to-slate-900 border-violet-500/50',
    gridPos: { col: 1, row: 3 },
    hasPortal: true,
    connectedTo: ['MIST', 'FEAR', 'AVENGERS_CENTER'],
    villains: [
      { id: 'mv-annihilus', name: 'Annihilus', villainId: 'annihilus', stars: 5, rewards: ['STAR', 'KEY', 'GEAR'] },
      { id: 'mv-blastaar-gal', name: 'Blastaar', villainId: 'blastaar', stars: 3, rewards: ['KEY', 'GEAR'] },
      { id: 'mv-skrulls', name: 'Skrulls', villainId: 'skrulls', stars: 3, rewards: ['KEY', 'BRAIN'] },
      { id: 'mv-veranke', name: 'Queen Veranke', villainId: 'queen-veranke', stars: 4, rewards: ['KEY', 'BRAIN'] },
    ],
    unlocks: ['Quasar', 'Phyla-Vell', 'Nova Prime', 'Moondragon', 'Cosmo', 'Goose'],
  },
  {
    id: 'AVENGERS_CENTER',
    name: 'Avengers Center',
    subtitle: 'Vingadores, Thanos & Doutor Destino',
    themeColor: 'from-blue-950/80 to-slate-900 border-sky-400/60',
    gridPos: { col: 2, row: 3, colSpan: 3 },
    hasPortal: true,
    connectedTo: ['XMEN_CENTER', 'GALAXY', 'FLAME', 'FEAR', 'ABYSS', 'CASTLE'],
    villains: [
      { id: 'mv-thanos', name: 'Thanos (Infinity Gauntlet)', villainId: 'thanos', stars: 10, rewards: ['STAR', 'MAGIC', 'BRAIN', 'KEY', 'GEAR', 'HOURGLASS'] },
      { id: 'mv-doom', name: 'Doctor Doom', villainId: 'doctor-doom', stars: 5, challenge: 'Takeover Challenge', rewards: ['KEY', 'BRAIN', 'MAGIC'] },
      { id: 'mv-red-skull', name: 'Red Skull', villainId: 'red-skull', stars: 3, rewards: ['KEY', 'GEAR'] },
      { id: 'mv-ultron', name: 'Ultron', villainId: 'ultron', stars: 3, rewards: ['KEY', 'GEAR'] },
      { id: 'mv-sinister6-avg', name: 'Sinister Six', villainId: 'green-goblin', stars: 6, rewards: ['KEY', 'STAR'] },
      { id: 'mv-kingpin', name: 'Kingpin', villainId: 'kingpin', stars: 5, rewards: ['KEY', 'BRAIN'] },
      { id: 'mv-kang', name: 'Kang', villainId: 'kang', stars: 4, rewards: ['KEY', 'HOURGLASS'] },
      { id: 'mv-killmonger', name: 'Killmonger', villainId: 'killmonger', stars: 3, rewards: ['KEY', 'GEAR'] },
    ],
    unlocks: ['Iron Man', 'Captain America', 'Black Widow', 'Hulk', 'Thor', 'Black Panther', 'Spider-Man', 'Avengers Team'],
  },
  {
    id: 'FLAME',
    name: 'Flame (Winter Guard)',
    subtitle: 'Fin Fang Foom & Guarda Invernal',
    themeColor: 'from-orange-950/70 to-slate-900 border-orange-500/50',
    gridPos: { col: 5, row: 3 },
    hasPortal: true,
    connectedTo: ['STARS', 'AVENGERS_CENTER', 'CASTLE'],
    villains: [
      { id: 'mv-finfangfoom', name: 'Fin Fang Foom', villainId: 'fin-fang-foom', stars: 6, rewards: ['STAR', 'KEY', 'EYE'] },
      { id: 'mv-crimson-dynamo', name: 'Crimson Dynamo', villainId: 'crimson-dynamo', stars: 8, challenge: 'Winter Guard Challenge', rewards: ['KEY', 'GEAR'] },
      { id: 'mv-moleman-flame', name: 'Mole Man', villainId: 'mole-man', stars: 5, challenge: 'Fin Fang Foom Challenge', rewards: ['KEY', 'GEAR'] },
      { id: 'mv-avalanche-flame', name: 'Avalanche', villainId: 'avalanche', stars: 3, challenge: 'Sentinel 1 Challenge', rewards: ['KEY'] },
      { id: 'mv-whitewidow-flame', name: 'White Widow', villainId: 'white-widow', stars: 2, rewards: ['KEY', 'GEAR'] },
    ],
    unlocks: ['Darkstar', 'Ursa Major', 'Red Guardian', 'White Widow', 'Aurora', 'Fantastic Four Team'],
  },
  {
    id: 'FEAR',
    name: 'Fear (Spider-Geddon)',
    subtitle: 'Aranhaverso & Sexteto Sinistro',
    themeColor: 'from-red-950/70 to-slate-900 border-red-500/50',
    gridPos: { col: 1, row: 4 },
    hasPortal: true,
    connectedTo: ['GALAXY', 'ABYSS', 'AVENGERS_CENTER'],
    villains: [
      { id: 'mv-morlun', name: 'Morlun', villainId: 'morlun', stars: 5, rewards: ['STAR', 'KEY'] },
      { id: 'mv-superior', name: 'Superior Spider-Man', villainId: 'superior-spider-man', stars: 5, rewards: ['KEY', 'GEAR'] },
      { id: 'mv-sinister-assembled', name: 'Sinister Six Assembled', villainId: 'green-goblin', stars: 6, rewards: ['STAR', 'KEY'] },
      { id: 'mv-lizard', name: 'Lizard', villainId: 'lizard', stars: 3, rewards: ['KEY', 'BRAIN'] },
      { id: 'mv-hobgoblin-fear', name: 'Hobgoblin', villainId: 'hobgoblin', stars: 3, rewards: ['KEY'] },
      { id: 'mv-scorpion-fear', name: 'Scorpion', villainId: 'scorpion', stars: 3, rewards: ['KEY', 'GEAR'] },
      { id: 'mv-spot', name: 'Spot', villainId: 'spot', stars: 3, rewards: ['KEY', 'BRAIN'] },
    ],
    unlocks: ['Scarlet Spider', 'Silk', 'Spider-Punk', 'Spider-Man Noir', 'Peni Parker', 'Spider-Army Team'],
  },
  {
    id: 'ABYSS',
    name: 'Abyss (Knull)',
    subtitle: 'Rei de Preto & Simbiontes',
    themeColor: 'from-rose-950/70 to-slate-900 border-rose-500/50',
    gridPos: { col: 2, row: 4 },
    hasPortal: true,
    connectedTo: ['FEAR', 'FOOL', 'AVENGERS_CENTER'],
    villains: [
      { id: 'mv-knull', name: 'Knull', villainId: 'knull', stars: 6, rewards: ['STAR', 'KEY', 'BRAIN'] },
      { id: 'mv-new-sinister', name: 'New Sinister Six', villainId: 'shriek', stars: 6, rewards: ['STAR', 'KEY'] },
      { id: 'mv-carnage-abyss', name: 'Carnage', villainId: 'carnage', stars: 5, challenge: 'Carnage Challenge', rewards: ['KEY', 'GEAR'] },
      { id: 'mv-venom-abyss', name: 'Venom', villainId: 'venom', stars: 4, challenge: 'Takeover Challenge', rewards: ['KEY', 'GEAR'] },
      { id: 'mv-scream', name: 'Scream', villainId: 'scream', stars: 3, rewards: ['KEY', 'BRAIN'] },
      { id: 'mv-shriek', name: 'Shriek', villainId: 'shriek', stars: 3, rewards: ['KEY'] },
      { id: 'mv-morbius-abyss', name: 'Morbius', villainId: 'morbius', stars: 3, challenge: 'Moderate Challenge', rewards: ['KEY', 'BRAIN'] },
    ],
    unlocks: ['Symbiote Spider-Man', 'Agent Venom', 'Anti-Venom', 'Hybrid', 'Agony', 'Lasher', 'Phage', 'Riot'],
  },
  {
    id: 'CASTLE',
    name: 'Castle (Asgard)',
    subtitle: 'Gorr, Hela, Loki & Ares',
    themeColor: 'from-amber-950/70 to-slate-900 border-amber-500/50',
    gridPos: { col: 4, row: 4 },
    hasPortal: true,
    connectedTo: ['AVENGERS_CENTER', 'FLAME', 'DARKNESS'],
    villains: [
      { id: 'mv-gorr', name: 'Gorr', villainId: 'gorr', stars: 5, rewards: ['STAR', 'KEY', 'MAGIC'] },
      { id: 'mv-wrecking-crew', name: 'Wrecking Crew', villainId: 'wrecker', stars: 6, rewards: ['KEY', 'GEAR'] },
      { id: 'mv-hela-castle', name: 'Hela', villainId: 'hela', stars: 5, challenge: 'Takeover Challenge', rewards: ['KEY', 'MAGIC'] },
      { id: 'mv-loki-castle', name: 'Loki', villainId: 'loki', stars: 5, challenge: 'Plan B Challenge', rewards: ['KEY', 'MAGIC'] },
      { id: 'mv-ares-castle', name: 'Ares', villainId: 'ares', stars: 5, challenge: 'Complications Challenge', rewards: ['KEY'] },
      { id: 'mv-enchantress', name: 'Enchantress', villainId: 'enchantress', stars: 3, rewards: ['KEY', 'MAGIC'] },
    ],
    unlocks: ['Alligator Loki', 'Kid Loki', 'Throg', 'Asgardians Team', 'Mjolnir', 'Stormbreaker'],
  },
  {
    id: 'DARKNESS',
    name: 'Darkness (Cabal)',
    subtitle: 'Dark Avengers & Iron Patriot',
    themeColor: 'from-slate-900 to-zinc-950 border-red-400/50',
    gridPos: { col: 5, row: 4 },
    hasPortal: true,
    connectedTo: ['CASTLE', 'SHIELD'],
    villains: [
      { id: 'mv-cabal', name: 'Cabal (Iron Patriot)', villainId: 'iron-patriot', stars: 5, rewards: ['STAR', 'FLAG', 'KEY'] },
      { id: 'mv-void-dark', name: 'The Void', villainId: 'the-void', stars: 7, challenge: 'Carnage Challenge', rewards: ['KEY', 'FLAG'] },
      { id: 'mv-goblin-dark', name: 'Green Goblin', villainId: 'green-goblin', stars: 6, challenge: 'Secret Identity Challenge', rewards: ['KEY', 'GEAR'] },
      { id: 'mv-taskmaster-dark', name: 'Taskmaster', villainId: 'taskmaster', stars: 5, challenge: 'Hazardous Locations Challenge', rewards: ['KEY', 'GEAR'] },
      { id: 'mv-venom-dark', name: 'Venom', villainId: 'venom', stars: 5, challenge: 'Complications Challenge', rewards: ['KEY', 'GEAR'] },
    ],
    unlocks: ['Ares', 'Moonstone', 'Daken', 'U.S.Agent', 'Dark Avengers Team', 'Defenders (Manhattan)'],
  },
  {
    id: 'FOOL',
    name: 'Fool (Deadpool)',
    subtitle: "Deadpool's Fun Maze",
    themeColor: 'from-pink-950/70 to-slate-900 border-pink-500/50',
    gridPos: { col: 1, row: 5 },
    hasPortal: true,
    connectedTo: ['ABYSS', 'MIDNIGHT'],
    villains: [
      { id: 'mv-silver-samurai-fool', name: 'Silver Samurai', villainId: 'silver-samurai', stars: 5, challenge: 'Sentinel 3 Challenge', rewards: ['KEY', 'GEAR'] },
      { id: 'mv-callisto-fool', name: 'Callisto', villainId: 'callisto', stars: 3, rewards: ['KEY', 'GEAR'] },
    ],
    unlocks: ['Deadpool (X-Force)', 'Deadpool Team-Up Team', 'Makeshift Weapon', 'Body Armor'],
  },
  {
    id: 'MIDNIGHT',
    name: 'Midnight (Sons)',
    subtitle: 'Witching Hour & Dark Dimension',
    themeColor: 'from-indigo-950/70 to-slate-900 border-purple-400/50',
    gridPos: { col: 2, row: 5 },
    hasPortal: true,
    connectedTo: ['FOOL', 'JOURNEY'],
    villains: [
      { id: 'mv-dormammu-mid', name: 'Dormammu', villainId: 'dormammu', stars: 6, challenge: 'Hard Challenge', rewards: ['STAR', 'MAGIC', 'HOURGLASS'] },
      { id: 'mv-scarlet-mid', name: 'Scarlet Witch', villainId: 'scarlet-witch', stars: 4, rewards: ['KEY', 'MAGIC'] },
      { id: 'mv-agatha', name: 'Agatha Harkness', villainId: 'agatha-harkness', stars: 3, rewards: ['KEY', 'MAGIC'] },
      { id: 'mv-morbius-mid', name: 'Morbius', villainId: 'morbius', stars: 3, rewards: ['KEY', 'BRAIN'] },
      { id: 'mv-darkchild-mid', name: 'Darkchild', villainId: 'darkchild', stars: 3, rewards: ['KEY', 'MAGIC'] },
    ],
    unlocks: ['Black Knight', 'Wong', 'Man-Thing', 'Elsa Bloodstone', 'Werewolf by Night', 'Midnight Sons Team'],
  },
  {
    id: 'JOURNEY',
    name: 'Journey (Start)',
    subtitle: 'Multiverse Core — Início',
    themeColor: 'from-indigo-950/70 to-slate-900 border-red-500/70',
    gridPos: { col: 3, row: 5 },
    hasPortal: true,
    connectedTo: ['MIDNIGHT', 'WAR'],
    villains: [
      { id: 'mv-emperor-doom', name: 'Emperor Doom', villainId: 'emperor-doom', stars: 4, rewards: ['STAR', 'KEY', 'GEAR'] },
      { id: 'mv-immortus', name: 'Immortus', villainId: 'immortus', stars: 3, rewards: ['KEY', 'HOURGLASS'] },
      { id: 'mv-maestro-start', name: 'Maestro', villainId: 'maestro', stars: 3, rewards: ['KEY', 'GEAR'] },
      { id: 'mv-klaw', name: 'Klaw', villainId: 'klaw', stars: 2, rewards: ['KEY', 'GEAR'] },
      { id: 'mv-cosmic-gr', name: 'Cosmic Ghost Rider', villainId: 'cosmic-ghost-rider', stars: 2, rewards: ['MAGIC', 'GEAR'] },
    ],
    unlocks: ['Captain Carter', 'Black Panther (Shuri)', 'Mighty Thor', 'Ironheart', 'Spider-Man 2099', 'Jeff', 'United Heroes'],
  },
  {
    id: 'WAR',
    name: 'War (Civil War)',
    subtitle: 'Registration Clash & Void',
    themeColor: 'from-blue-950/70 via-slate-900 to-red-950/70 border-sky-500/50',
    gridPos: { col: 4, row: 5 },
    hasPortal: true,
    connectedTo: ['JOURNEY', 'SHIELD'],
    villains: [
      { id: 'mv-reg-clash', name: 'Registration Clash (Civil War)', villainId: 'iron-man', stars: 5, rewards: ['STAR', 'KEY', 'CHOICE'] },
      { id: 'mv-dark-avengers-war', name: 'Dark Avengers', villainId: 'dark-avengers', stars: 5, rewards: ['KEY', 'BRAIN', 'HOURGLASS'] },
      { id: 'mv-void-war', name: 'The Void', villainId: 'the-void', stars: 5, rewards: ['KEY', 'HOURGLASS'] },
    ],
    unlocks: ['Captain America (Classic)', 'Iron Man (Civil War)', 'Wiccan', 'Hulkling', 'Patriot', 'Kate Bishop', 'Young Avengers Team'],
  },
  {
    id: 'SHIELD',
    name: 'S.H.I.E.L.D.',
    subtitle: 'Espionagem, Hydra & Red Hulk',
    themeColor: 'from-sky-950/70 to-slate-900 border-sky-400/50',
    gridPos: { col: 5, row: 5 },
    hasPortal: true,
    connectedTo: ['WAR', 'DARKNESS'],
    villains: [
      { id: 'mv-redhulk-shield', name: 'Red Hulk', villainId: 'red-hulk', stars: 4, challenge: 'Endangered Locations Challenge', rewards: ['KEY', 'GEAR'] },
      { id: 'mv-zemo-shield', name: 'Baron Zemo', villainId: 'baron-zemo', stars: 4, challenge: 'Secret Identity Challenge', rewards: ['KEY', 'BRAIN'] },
      { id: 'mv-crossbones', name: 'Crossbones', villainId: 'crossbones', stars: 3, rewards: ['KEY', 'GEAR'] },
      { id: 'mv-usagent-shield', name: 'U.S.Agent', villainId: 'us-agent', stars: 3, rewards: ['KEY', 'GEAR'] },
      { id: 'mv-superskrull-shield', name: 'Super-Skrull', villainId: 'super-skrull', stars: 3, rewards: ['KEY', 'BRAIN'] },
    ],
    unlocks: ['Nick Fury Sr.', 'Maria Hill', 'Quake', 'Captain America (Sam Wilson)', 'Redwing', 'S.H.I.E.L.D. Team'],
  },
];
