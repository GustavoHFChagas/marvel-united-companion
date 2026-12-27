export interface MegaverseVillainNode {
  id: string;
  name: string;
  villainId?: string;
  stars: number;
  challenge?: string;
}

export interface MegaverseSection {
  id: string;
  name: string;
  subtitle: string;
  themeColor: string;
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
    id: 'JOURNEY',
    name: 'Journey (Start)',
    subtitle: 'Multiverse Core — Ponto de partida',
    themeColor: 'from-indigo-950/70 to-slate-900 border-indigo-500/50',
    villains: [
      { id: 'mv-emperor-doom', name: 'Emperor Doom', villainId: 'emperor-doom', stars: 4 },
      { id: 'mv-immortus', name: 'Immortus', villainId: 'immortus', stars: 3 },
      { id: 'mv-maestro-start', name: 'Maestro', villainId: 'maestro', stars: 3 },
      { id: 'mv-klaw', name: 'Klaw', villainId: 'klaw', stars: 2 },
      { id: 'mv-cosmic-gr', name: 'Cosmic Ghost Rider', villainId: 'cosmic-ghost-rider', stars: 2 },
    ],
    unlocks: ['Captain Carter', 'Black Panther (Shuri)', 'Mighty Thor', 'Ironheart', 'Spider-Man 2099', 'Loki', 'Jeff', 'United Heroes', 'A-Force', 'Wakandans'],
  },
  {
    id: 'CHARIOT',
    name: 'Chariot (Age of Apocalypse)',
    subtitle: 'Realidade de Apocalipse',
    themeColor: 'from-purple-950/70 to-slate-900 border-purple-500/50',
    villains: [
      { id: 'mv-apocalypse-aoa', name: 'Apocalypse (AoA)', villainId: 'apocalypse', stars: 7 },
      { id: 'mv-nemesis', name: 'Nemesis', villainId: 'nemesis', stars: 4 },
      { id: 'mv-dark-beast', name: 'Dark Beast', villainId: 'dark-beast', stars: 5 },
      { id: 'mv-shaw-aoa', name: 'Sebastian Shaw', villainId: 'sebastian-shaw', stars: 3 },
      { id: 'mv-omega-aoa', name: 'Omega Red', villainId: 'omega-red', stars: 3 },
    ],
    unlocks: ['Magneto (AoA)', 'X-Man', 'Blink', 'Morph', 'Sabretooth & Wildchild', 'Lockheed', 'Resistance Team', 'Gen-X Team', 'Excalibur Team'],
  },
  {
    id: 'FINALITY',
    name: 'Finality (Galactus)',
    subtitle: 'A Chegada de Galactus & Arautos',
    themeColor: 'from-fuchsia-950/70 to-slate-900 border-fuchsia-500/50',
    villains: [
      { id: 'mv-galactus', name: 'The Coming of Galactus', villainId: 'galactus', stars: 12 },
      { id: 'mv-heralds-1', name: 'Heralds of Galactus', villainId: 'firelord', stars: 7 },
      { id: 'mv-heralds-mod', name: 'Modular Heralds', villainId: 'terrax', stars: 7, challenge: 'Modular Heralds' },
      { id: 'mv-firelord', name: 'Firelord', villainId: 'firelord', stars: 3 },
      { id: 'mv-airwalker', name: 'Air-Walker', villainId: 'air-walker', stars: 3 },
      { id: 'mv-terrax', name: 'Terrax', villainId: 'terrax', stars: 3 },
      { id: 'mv-nova', name: 'Nova (Frankie Raye)', villainId: 'nova', stars: 3 },
    ],
    unlocks: ['Silver Surfer', 'Nova (Frankie Raye)'],
  },
  {
    id: 'EXILE',
    name: 'Exile (World War Hulk)',
    subtitle: 'Sakaar & Guerra contra os Illuminati',
    themeColor: 'from-emerald-950/70 to-slate-900 border-emerald-500/50',
    villains: [
      { id: 'mv-wwh-1', name: 'Hulk World Breaker (1)', villainId: 'world-breaker-hulk', stars: 6, challenge: 'Complications Challenge' },
      { id: 'mv-wwh-2', name: 'Hulk World Breaker (2)', villainId: 'world-breaker-hulk', stars: 6 },
      { id: 'mv-maestro-exile', name: 'Maestro', villainId: 'maestro', stars: 3, challenge: 'Plan B Challenge' },
      { id: 'mv-abomination', name: 'Abomination', villainId: 'abomination', stars: 3 },
      { id: 'mv-redhulk-exile', name: 'Red Hulk', villainId: 'red-hulk', stars: 3 },
      { id: 'mv-titania', name: 'Titania', villainId: 'titania', stars: 3 },
    ],
    unlocks: ['Gladiator Hulk', 'Hulkbuster', 'Hercules', 'Doc Samson', 'Grey Hulk', 'Illuminati Team', 'Champions Team'],
  },
  {
    id: 'MIST',
    name: 'Mist (War of Kings)',
    subtitle: 'Inumanos & Império Kree',
    themeColor: 'from-cyan-950/70 to-slate-900 border-cyan-500/50',
    villains: [
      { id: 'mv-maximus', name: 'Maximus', villainId: 'maximus', stars: 4 },
      { id: 'mv-ronan-mist', name: 'Ronan the Accuser', villainId: 'ronan', stars: 4 },
      { id: 'mv-vulcan-mist', name: 'Vulcan', villainId: 'vulcan', stars: 4, challenge: 'Plan B Challenge' },
      { id: 'mv-blastaar-mist', name: 'Blastaar', villainId: 'blastaar', stars: 3, challenge: 'Complications Challenge' },
    ],
    unlocks: ['Black Bolt', 'Medusa', 'Crystal', 'Gorgon', 'Karnak', 'Triton', 'Lockjaw', 'Moon Girl & Devil Dinosaur', 'Inhumans Team'],
  },
  {
    id: 'GALAXY',
    name: 'Galaxy (Annihilation)',
    subtitle: 'Aniquilação, Kree & Skrulls',
    themeColor: 'from-violet-950/70 to-slate-900 border-violet-500/50',
    villains: [
      { id: 'mv-annihilus', name: 'Annihilus', villainId: 'annihilus', stars: 5 },
      { id: 'mv-blastaar-gal', name: 'Blastaar', villainId: 'blastaar', stars: 3 },
      { id: 'mv-skrulls', name: 'Skrulls', villainId: 'skrulls', stars: 3 },
      { id: 'mv-veranke', name: 'Queen Veranke', villainId: 'queen-veranke', stars: 4 },
    ],
    unlocks: ['Quasar', 'Phyla-Vell', 'Nova Prime', 'Moondragon', 'Cosmo', 'Goose', 'The Collector'],
  },
  {
    id: 'STARS',
    name: 'Stars (Shi-Ar & Brood)',
    subtitle: 'Império Shi-Ar & Alto Evolucionário',
    themeColor: 'from-indigo-950/70 to-slate-900 border-indigo-400/50',
    villains: [
      { id: 'mv-high-evo', name: 'High Evolutionary', villainId: 'high-evolutionary', stars: 5 },
      { id: 'mv-brood-queen', name: 'Brood Queen', villainId: 'brood-queen', stars: 5 },
      { id: 'mv-deathbird', name: 'Deathbird', villainId: 'deathbird', stars: 5, challenge: 'Complications Challenge' },
      { id: 'mv-vulcan-stars', name: 'Vulcan', villainId: 'vulcan', stars: 3 },
      { id: 'mv-gladiator', name: 'Gladiator', villainId: 'gladiator', stars: 3 },
    ],
    unlocks: ["Ch'od", 'Corsair', 'Hepzibah', 'Raza', 'Lilandra', 'Starjammers Team', 'Guardians of the Galaxy Team'],
  },
  {
    id: 'FLAME',
    name: 'Flame (Winter Guard & Foom)',
    subtitle: 'Guarda Invernal & Monstros',
    themeColor: 'from-orange-950/70 to-slate-900 border-orange-500/50',
    villains: [
      { id: 'mv-finfangfoom', name: 'Fin Fang Foom', villainId: 'fin-fang-foom', stars: 6 },
      { id: 'mv-crimson-dynamo', name: 'Crimson Dynamo', villainId: 'crimson-dynamo', stars: 8, challenge: 'Winter Guard Challenge' },
      { id: 'mv-moleman-flame', name: 'Mole Man', villainId: 'mole-man', stars: 5, challenge: 'Fin Fang Foom Challenge' },
      { id: 'mv-avalanche-flame', name: 'Avalanche', villainId: 'avalanche', stars: 3, challenge: 'Sentinel 1 Challenge' },
      { id: 'mv-whitewidow-flame', name: 'White Widow', villainId: 'white-widow', stars: 2 },
    ],
    unlocks: ['Darkstar', 'Ursa Major', 'Red Guardian', 'White Widow', 'Aurora', 'Fantastic Four Team'],
  },
  {
    id: 'FEAR',
    name: 'Fear (Spider-Geddon)',
    subtitle: 'Aranhaverso & Sexteto Sinistro',
    themeColor: 'from-red-950/70 to-slate-900 border-red-500/50',
    villains: [
      { id: 'mv-morlun', name: 'Morlun', villainId: 'morlun', stars: 5 },
      { id: 'mv-superior', name: 'Superior Spider-Man', villainId: 'superior-spider-man', stars: 5 },
      { id: 'mv-sinister-assembled', name: 'Sinister Six Assembled', villainId: 'green-goblin', stars: 6 },
      { id: 'mv-lizard', name: 'Lizard', villainId: 'lizard', stars: 3 },
      { id: 'mv-hobgoblin-fear', name: 'Hobgoblin', villainId: 'hobgoblin', stars: 3 },
      { id: 'mv-scorpion-fear', name: 'Scorpion', villainId: 'scorpion', stars: 3 },
      { id: 'mv-spot', name: 'Spot', villainId: 'spot', stars: 3 },
    ],
    unlocks: ['Scarlet Spider', 'Silk', 'Spider-Punk', 'Spider-Man Noir', 'Peni Parker', 'Spider-Army Team', 'Marvel Knights Team'],
  },
  {
    id: 'ABYSS',
    name: 'Abyss (Knull & Symbiotes)',
    subtitle: 'Rei de Preto & Carnificina Máxima',
    themeColor: 'from-rose-950/70 to-slate-900 border-rose-500/50',
    villains: [
      { id: 'mv-knull', name: 'Knull', villainId: 'knull', stars: 6 },
      { id: 'mv-new-sinister', name: 'New Sinister Six', villainId: 'shriek', stars: 6 },
      { id: 'mv-carnage-abyss', name: 'Carnage', villainId: 'carnage', stars: 5, challenge: 'Carnage Challenge' },
      { id: 'mv-venom-abyss', name: 'Venom', villainId: 'venom', stars: 4, challenge: 'Takeover Challenge' },
      { id: 'mv-scream', name: 'Scream', villainId: 'scream', stars: 3 },
      { id: 'mv-shriek', name: 'Shriek', villainId: 'shriek', stars: 3 },
      { id: 'mv-morbius-abyss', name: 'Morbius', villainId: 'morbius', stars: 3, challenge: 'Moderate Challenge' },
    ],
    unlocks: ['Symbiote Spider-Man', 'Agent Venom', 'Anti-Venom', 'Hybrid', 'Agony', 'Lasher', 'Phage', 'Riot'],
  },
  {
    id: 'CASTLE',
    name: 'Castle (Asgard & Nove Reinos)',
    subtitle: 'Gorr, Hela, Loki & Ares',
    themeColor: 'from-amber-950/70 to-slate-900 border-amber-500/50',
    villains: [
      { id: 'mv-gorr', name: 'Gorr', villainId: 'gorr', stars: 5 },
      { id: 'mv-wrecking-crew', name: 'Wrecking Crew', villainId: 'wrecker', stars: 6 },
      { id: 'mv-hela-castle', name: 'Hela', villainId: 'hela', stars: 5, challenge: 'Takeover Challenge' },
      { id: 'mv-loki-castle', name: 'Loki', villainId: 'loki', stars: 5, challenge: 'Plan B Challenge' },
      { id: 'mv-ares-castle', name: 'Ares', villainId: 'ares', stars: 5, challenge: 'Complications Challenge' },
      { id: 'mv-enchantress', name: 'Enchantress', villainId: 'enchantress', stars: 3 },
    ],
    unlocks: ['Alligator Loki', 'Kid Loki', 'Throg', 'Asgardians Team', 'Mjolnir', 'Stormbreaker', 'Scepter'],
  },
  {
    id: 'DARKNESS',
    name: 'Darkness (Cabal & Dark Avengers)',
    subtitle: 'Reinado Sombrio & Iron Patriot',
    themeColor: 'from-slate-900 to-zinc-950 border-red-400/50',
    villains: [
      { id: 'mv-cabal', name: 'Cabal (Iron Patriot)', villainId: 'iron-patriot', stars: 5 },
      { id: 'mv-void-dark', name: 'The Void', villainId: 'the-void', stars: 7, challenge: 'Carnage Challenge' },
      { id: 'mv-goblin-dark', name: 'Green Goblin', villainId: 'green-goblin', stars: 6, challenge: 'Secret Identity Challenge' },
      { id: 'mv-taskmaster-dark', name: 'Taskmaster', villainId: 'taskmaster', stars: 5, challenge: 'Hazardous Locations Challenge' },
      { id: 'mv-venom-dark', name: 'Venom', villainId: 'venom', stars: 5, challenge: 'Complications Challenge' },
    ],
    unlocks: ['Ares', 'Moonstone', 'Daken', 'U.S.Agent', 'Dark Avengers Team', 'Defenders (Manhattan)'],
  },
  {
    id: 'FOOL',
    name: "Fool (Deadpool's Fun Maze)",
    subtitle: 'Labirinto do Deadpool',
    themeColor: 'from-pink-950/70 to-slate-900 border-pink-500/50',
    villains: [
      { id: 'mv-silver-samurai-fool', name: 'Silver Samurai', villainId: 'silver-samurai', stars: 5, challenge: 'Sentinel 3 Challenge' },
      { id: 'mv-callisto-fool', name: 'Callisto', villainId: 'callisto', stars: 3 },
    ],
    unlocks: ['Deadpool (X-Force)', 'Deadpool Team-Up Team', 'Makeshift Weapon', 'Body Armor'],
  },
  {
    id: 'MIDNIGHT',
    name: 'Midnight (Witching Hour)',
    subtitle: 'Filhos da Meia-Noite & Dimensão Sombria',
    themeColor: 'from-indigo-950/70 to-slate-900 border-purple-400/50',
    villains: [
      { id: 'mv-dormammu-mid', name: 'Dormammu', villainId: 'dormammu', stars: 6, challenge: 'Hard Challenge' },
      { id: 'mv-scarlet-mid', name: 'Scarlet Witch', villainId: 'scarlet-witch', stars: 4 },
      { id: 'mv-agatha', name: 'Agatha Harkness', villainId: 'agatha-harkness', stars: 3 },
      { id: 'mv-morbius-mid', name: 'Morbius', villainId: 'morbius', stars: 3 },
      { id: 'mv-darkchild-mid', name: 'Darkchild', villainId: 'darkchild', stars: 3 },
    ],
    unlocks: ['Black Knight', 'Wong', 'Man-Thing', 'Elsa Bloodstone', 'Werewolf by Night', 'Ghost Rider', 'Midnight Sons Team', 'Savage Avengers Team'],
  },
  {
    id: 'WAR',
    name: 'War (Civil War)',
    subtitle: 'Registration Clash & Vácuo',
    themeColor: 'from-blue-950/70 via-slate-900 to-red-950/70 border-sky-500/50',
    villains: [
      { id: 'mv-reg-clash', name: 'Registration Clash (Civil War)', villainId: 'iron-man', stars: 5 },
      { id: 'mv-dark-avengers-war', name: 'Dark Avengers', villainId: 'dark-avengers', stars: 5 },
      { id: 'mv-void-war', name: 'The Void', villainId: 'the-void', stars: 5 },
    ],
    unlocks: ['Captain America (Classic)', 'Iron Man (Civil War)', 'Wiccan', 'Hulkling', 'Patriot', 'Kate Bishop', 'Stature', 'Iron Spider', 'Sentry', 'Young Avengers Team'],
  },
  {
    id: 'SHIELD',
    name: 'S.H.I.E.L.D.',
    subtitle: 'Espionagem, Hydra & Red Hulk',
    themeColor: 'from-sky-950/70 to-slate-900 border-sky-400/50',
    villains: [
      { id: 'mv-redhulk-shield', name: 'Red Hulk', villainId: 'red-hulk', stars: 4, challenge: 'Endangered Locations Challenge' },
      { id: 'mv-zemo-shield', name: 'Baron Zemo', villainId: 'baron-zemo', stars: 4, challenge: 'Secret Identity Challenge' },
      { id: 'mv-crossbones', name: 'Crossbones', villainId: 'crossbones', stars: 3 },
      { id: 'mv-usagent-shield', name: 'U.S.Agent', villainId: 'us-agent', stars: 3 },
      { id: 'mv-superskrull-shield', name: 'Super-Skrull', villainId: 'super-skrull', stars: 3 },
    ],
    unlocks: ['Nick Fury Sr.', 'Maria Hill', 'Quake', 'Captain America (Sam Wilson)', 'Redwing', 'S.H.I.E.L.D. Team', 'Force Works Team'],
  },
  {
    id: 'XMEN_CENTER',
    name: 'X-Men Center',
    subtitle: 'Instituto Xavier, Fênix Negra, Onslaught & Apocalipse',
    themeColor: 'from-blue-950/80 to-slate-900 border-amber-400/60',
    villains: [
      { id: 'mv-dark-phoenix', name: 'Dark Phoenix (Phoenix Five)', villainId: 'dark-phoenix', stars: 7 },
      { id: 'mv-onslaught', name: 'Onslaught', villainId: 'onslaught', stars: 6 },
      { id: 'mv-sentinels', name: 'Sentinels + Nimrod', villainId: 'nimrod', stars: 5 },
      { id: 'mv-apocalypse-x', name: 'Apocalypse (+ Horsemen)', villainId: 'apocalypse', stars: 6 },
      { id: 'mv-sinister-x', name: 'Mister Sinister', villainId: 'mister-sinister', stars: 5 },
      { id: 'mv-magneto-x', name: 'Magneto', villainId: 'magneto', stars: 5, challenge: 'Sentinel 3 Challenge' },
      { id: 'mv-juggernaut-x', name: 'Juggernaut', villainId: 'juggernaut', stars: 4 },
      { id: 'mv-sabretooth-x', name: 'Sabretooth', villainId: 'sabretooth', stars: 3, challenge: 'Remove Single Wilds' },
    ],
    unlocks: ['Cyclops', 'Jean Grey', 'Wolverine', 'Storm', 'Beast', 'Professor X', 'Iceman', 'Gambit', 'Rogue', 'Nightcrawler', 'Kitty Pryde', 'X-Men Team'],
  },
  {
    id: 'AVENGERS_CENTER',
    name: 'Avengers Center',
    subtitle: 'Vingadores, Ordem Negra, Thanos & Doutor Destino',
    themeColor: 'from-blue-950/80 to-slate-900 border-sky-400/60',
    villains: [
      { id: 'mv-thanos', name: 'Thanos (Infinity Gauntlet)', villainId: 'thanos', stars: 10 },
      { id: 'mv-doom', name: 'Doctor Doom', villainId: 'doctor-doom', stars: 5, challenge: 'Takeover Challenge' },
      { id: 'mv-red-skull', name: 'Red Skull', villainId: 'red-skull', stars: 3 },
      { id: 'mv-ultron', name: 'Ultron', villainId: 'ultron', stars: 3 },
      { id: 'mv-sinister6-avg', name: 'Sinister Six', villainId: 'green-goblin', stars: 6 },
      { id: 'mv-kingpin', name: 'Kingpin', villainId: 'kingpin', stars: 5 },
      { id: 'mv-kang', name: 'Kang', villainId: 'kang', stars: 4 },
      { id: 'mv-killmonger', name: 'Killmonger', villainId: 'killmonger', stars: 3 },
    ],
    unlocks: ['Iron Man', 'Captain America', 'Black Widow', 'Hulk', 'Thor', 'Black Panther', 'Spider-Man', 'Doctor Strange', 'Avengers Team'],
  },
];
