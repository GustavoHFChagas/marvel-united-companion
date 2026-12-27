import { LocationItem } from '../types/marvel';

export const LOCATIONS: LocationItem[] = [
  // S1 Core
  {
    id: 'loc-avengers-mansion',
    name: 'Avengers Mansion',
    expansionId: 's1-core',
    themes: ['avengers', 'nyc-street'],
    effect: 'Draw cards until you have 3 in hand.',
  },
  {
    id: 'loc-avengers-tower',
    name: 'Avengers Tower',
    expansionId: 's1-core',
    themes: ['avengers', 'nyc-street'],
    effect: 'Search your deck for 1 card, shuffle, and place it on top.',
  },
  {
    id: 'loc-central-park',
    name: 'Central Park',
    expansionId: 's1-core',
    themes: ['nyc-street', 'avengers', 'spider-verse'],
    effect: 'Move up to 2 Civilians or Thugs from here to any other location.',
  },
  {
    id: 'loc-ny-police-hq',
    name: 'New York Police HQ',
    expansionId: 's1-core',
    themes: ['nyc-street', 'spider-verse'],
    effect: 'Discard 1 Thug from any location.',
  },
  {
    id: 'loc-shield-helicarrier',
    name: 'S.H.I.E.L.D. Helicarrier',
    expansionId: 's1-core',
    themes: ['avengers', 'hydra-aim'],
    effect: 'Move to any other location.',
  },
  {
    id: 'loc-shield-hq',
    name: 'S.H.I.E.L.D. HQ',
    expansionId: 's1-core',
    themes: ['avengers', 'hydra-aim'],
    effect: 'Discard 1 card to the bottom of your deck to remove 1 Crisis token anywhere.',
  },
  {
    id: 'loc-stark-labs',
    name: 'Stark Labs',
    expansionId: 's1-core',
    themes: ['avengers', 'hydra-aim'],
    effect: 'Swap a card from your hand with 1 of your cards in the Storyline.',
  },
  {
    id: 'loc-times-square',
    name: 'Times Square',
    expansionId: 's1-core',
    themes: ['nyc-street', 'spider-verse'],
    effect: 'Rescue 1 Civilian from this location.',
  },

  // S1 Tales of Asgard
  {
    id: 'loc-asgard-palace',
    name: 'Throne Room of Asgard',
    expansionId: 's1-asgard',
    themes: ['asgard', 'mystic'],
  },
  {
    id: 'loc-bifrost',
    name: 'The Bifrost',
    expansionId: 's1-asgard',
    themes: ['asgard', 'cosmic'],
  },
  {
    id: 'loc-odin-vault',
    name: "Odin's Vault",
    expansionId: 's1-asgard',
    themes: ['asgard', 'mystic'],
  },
  {
    id: 'loc-heimdall-observatory',
    name: "Heimdall's Observatory",
    expansionId: 's1-asgard',
    themes: ['asgard', 'cosmic'],
  },

  // S1 Guardians of the Galaxy
  {
    id: 'loc-knowhere',
    name: 'Knowhere',
    expansionId: 's1-gotg',
    themes: ['cosmic'],
  },
  {
    id: 'loc-milano',
    name: 'The Milano',
    expansionId: 's1-gotg',
    themes: ['cosmic'],
  },
  {
    id: 'loc-dark-aster',
    name: 'Dark Aster',
    expansionId: 's1-gotg',
    themes: ['cosmic'],
  },
  {
    id: 'loc-xandar',
    name: 'Xandar',
    expansionId: 's1-gotg',
    themes: ['cosmic'],
  },

  // S1 Rise of the Black Panther
  {
    id: 'loc-wakanda-palace',
    name: 'Royal Palace of Wakanda',
    expansionId: 's1-wakanda',
    themes: ['wakanda', 'avengers'],
  },
  {
    id: 'loc-vibranium-mound',
    name: 'Great Vibranium Mound',
    expansionId: 's1-wakanda',
    themes: ['wakanda'],
  },
  {
    id: 'loc-shuri-lab',
    name: "Shuri's Lab",
    expansionId: 's1-wakanda',
    themes: ['wakanda', 'avengers'],
  },
  {
    id: 'loc-warrior-falls',
    name: 'Warrior Falls',
    expansionId: 's1-wakanda',
    themes: ['wakanda'],
  },

  // S1 Enter the Spider-Verse & Sinister Six
  {
    id: 'loc-daily-bugle',
    name: 'Daily Bugle',
    expansionId: 's1-spiderverse',
    themes: ['spider-verse', 'nyc-street'],
  },
  {
    id: 'loc-oscorp',
    name: 'Oscorp',
    expansionId: 's1-spiderverse',
    themes: ['spider-verse', 'nyc-street'],
  },
  {
    id: 'loc-brooklyn-bridge',
    name: 'Brooklyn Bridge',
    expansionId: 's1-spiderverse',
    themes: ['spider-verse', 'nyc-street'],
  },
  {
    id: 'loc-queens',
    name: 'Queens',
    expansionId: 's1-spiderverse',
    themes: ['spider-verse', 'nyc-street'],
  },
  {
    id: 'loc-nyc-bank',
    name: 'Manhattan Bank',
    expansionId: 's1-sinister6',
    themes: ['spider-verse', 'nyc-street'],
  },
  {
    id: 'loc-coney-island',
    name: 'Coney Island',
    expansionId: 's1-sinister6',
    themes: ['spider-verse', 'nyc-street'],
  },

  // S1 Infinity Gauntlet
  {
    id: 'loc-sanctuary-ii',
    name: 'Sanctuary II',
    expansionId: 's1-infinity',
    themes: ['cosmic'],
  },
  {
    id: 'loc-titan',
    name: 'Titan',
    expansionId: 's1-infinity',
    themes: ['cosmic'],
  },
  {
    id: 'loc-vormir',
    name: 'Vormir',
    expansionId: 's1-infinity',
    themes: ['cosmic', 'mystic'],
  },
  {
    id: 'loc-avengers-compound',
    name: 'Avengers Compound',
    expansionId: 's1-infinity',
    themes: ['avengers', 'cosmic'],
  },

  // S2 X-Men Core & Expansions
  {
    id: 'loc-xavier-school',
    name: "Xavier's School for Gifted Youngsters",
    expansionId: 's2-core',
    themes: ['x-men'],
  },
  {
    id: 'loc-danger-room',
    name: 'Danger Room',
    expansionId: 's2-core',
    themes: ['x-men'],
  },
  {
    id: 'loc-cerebro',
    name: 'Cerebro',
    expansionId: 's2-core',
    themes: ['x-men'],
  },
  {
    id: 'loc-genosha',
    name: 'Genosha',
    expansionId: 's2-core',
    themes: ['x-men', 'apocalypse'],
  },
  {
    id: 'loc-muir-island',
    name: 'Muir Island',
    expansionId: 's2-core',
    themes: ['x-men'],
  },
  {
    id: 'loc-asteroid-m',
    name: 'Asteroid M',
    expansionId: 's2-core',
    themes: ['x-men', 'cosmic'],
  },
  {
    id: 'loc-weapon-x',
    name: 'Weapon X Facility',
    expansionId: 's2-core',
    themes: ['x-men', 'hydra-aim'],
  },
  {
    id: 'loc-savage-land',
    name: 'The Savage Land',
    expansionId: 's2-blue',
    themes: ['x-men', 'avengers'],
  },
  {
    id: 'loc-hellfire-club',
    name: 'Hellfire Club',
    expansionId: 's2-gold',
    themes: ['x-men', 'nyc-street'],
  },
  {
    id: 'loc-deadpool-apt',
    name: "Deadpool's Apartment",
    expansionId: 's2-deadpool',
    themes: ['x-men', 'nyc-street'],
  },
  {
    id: 'loc-baxter-building',
    name: 'Baxter Building',
    expansionId: 's2-ff',
    themes: ['fantastic-four', 'nyc-street'],
  },
  {
    id: 'loc-negative-zone',
    name: 'Negative Zone',
    expansionId: 's2-ff',
    themes: ['fantastic-four', 'cosmic'],
  },
  {
    id: 'loc-latveria',
    name: 'Castle Doom (Latveria)',
    expansionId: 's2-ff',
    themes: ['fantastic-four', 'mystic'],
  },
  {
    id: 'loc-egypt-apocalypse',
    name: 'Akkaba (Ancient Egypt)',
    expansionId: 's2-apocalypse',
    themes: ['apocalypse', 'x-men'],
  },
  {
    id: 'loc-futuristic-ny',
    name: 'Dystopian New York (2029)',
    expansionId: 's2-dofp',
    themes: ['x-men', 'multiverse'],
  },

  // S3 Multiverse Core & Expansions
  {
    id: 'loc-tva',
    name: 'TVA (Time Variance Authority)',
    expansionId: 's3-core',
    themes: ['multiverse'],
  },
  {
    id: 'loc-nueva-york',
    name: '2099 Nueva York',
    expansionId: 's3-core',
    themes: ['multiverse', 'spider-verse'],
  },
  {
    id: 'loc-doomstadt',
    name: 'Doomstadt',
    expansionId: 's3-core',
    themes: ['multiverse', 'mystic', 'fantastic-four'],
  },
  {
    id: 'loc-limbo',
    name: 'Limbo',
    expansionId: 's3-witchinghour',
    themes: ['mystic', 'x-men'],
  },
  {
    id: 'loc-sanctum-sanctorum',
    name: 'Sanctum Sanctorum',
    expansionId: 's3-witchinghour',
    themes: ['mystic', 'nyc-street', 'avengers'],
  },
  {
    id: 'loc-sakaar-arena',
    name: 'Sakaar Great Arena',
    expansionId: 's3-wwh',
    themes: ['gamma', 'cosmic'],
  },
  {
    id: 'loc-madison-square',
    name: 'Madison Square Garden (WWH)',
    expansionId: 's3-wwh',
    themes: ['gamma', 'nyc-street', 'avengers'],
  },
  {
    id: 'loc-ravencroft',
    name: 'Ravencroft Institute',
    expansionId: 's3-carnage',
    themes: ['spider-verse', 'nyc-street'],
  },
  {
    id: 'loc-chandilar',
    name: 'Chandilar (Shi-Ar Throneworld)',
    expansionId: 's3-warkings',
    themes: ['cosmic', 'x-men'],
  },
  {
    id: 'loc-attilan',
    name: 'Attilan',
    expansionId: 's3-warkings',
    themes: ['cosmic'],
  },
  {
    id: 'loc-taalo-galactus',
    name: 'Taa II (Galactus Worldship)',
    expansionId: 's3-galactus',
    themes: ['cosmic', 'fantastic-four'],
  },
  {
    id: 'loc-age-of-apoc-ny',
    name: 'Apocalypse Citadel (AoA)',
    expansionId: 's3-aoa',
    themes: ['apocalypse', 'x-men', 'multiverse'],
  },
];
