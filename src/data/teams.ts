export interface TeamDeck {
  id: string;
  name: string;
  cardCount: number;
  members: string[];
  specialRule?: string;
}

export const TEAM_DECKS: TeamDeck[] = [
  { id: 'team-united-heroes', name: 'United Heroes', cardCount: 6, members: ['*'], specialRule: 'Any Hero can be used with this Team Deck.' },
  { id: 'team-avengers', name: 'Avengers', cardCount: 6, members: ['Ant-Man', 'Black Knight', 'Black Widow', 'Captain America', 'Captain America (Classic)', 'Captain America (Sam Wilson)', 'Captain Marvel', 'Falcon', 'Firestar', 'Gladiator Hulk', 'Hawkeye', 'Hercules', 'Hulk', 'Iron Man', 'Iron Man (Civil War)', 'Iron Man (Hulkbuster)', 'Quicksilver', 'Scarlet Witch', 'She-Hulk', 'Thor', 'Wasp', 'Winter Soldier'] },
  { id: 'team-new-avengers', name: 'New Avengers', cardCount: 6, members: ['Captain America', 'Captain America (Classic)', 'Iron Man', 'Iron Man (Civil War)', 'Iron Man (Hulkbuster)', 'Logan', 'Luke Cage', 'Ronin', 'Sentry', 'Spider-Man', 'Spider-Woman', 'Squirrel Girl', 'The Thing', 'Weapon X', 'Wolverine'] },
  { id: 'team-west-coast', name: 'West Coast Avengers', cardCount: 6, members: ['Hawkeye', 'Iron Man', 'Iron Man (Civil War)', 'Iron Man (Hulkbuster)', 'Mockingbird', 'Scarlet Witch', 'Tigra', 'Vision', 'War Machine', 'Wonder Man'] },
  { id: 'team-dark-avengers', name: 'Dark Avengers', cardCount: 6, members: ['Ares', 'Daken', 'Moonstone', 'Sentry', 'Songbird', 'U.S.Agent'] },
  { id: 'team-savage-avengers', name: 'Savage Avengers', cardCount: 6, members: ['Black Knight', 'Black Widow', 'Daredevil', 'Darkchild', 'Doctor Doom', 'Elektra', 'Ghost Rider', 'Ghost Rider (Johnny Blaze)', 'Juggernaut', 'Logan', 'Magik', 'Weapon X', 'Wolverine'] },
  { id: 'team-young-avengers', name: 'Young Avengers', cardCount: 6, members: ['America Chavez', 'Hulkling', 'Iron Lad', 'Kate Bishop', 'Kid Loki', 'Patriot', 'Speed', 'Stature', 'Wiccan'] },
  { id: 'team-a-force', name: 'A-Force', cardCount: 6, members: ['America Chavez', 'Captain Marvel', 'Dazzler', 'Kate Bishop', 'Medusa', 'Mighty Thor', 'She-Hulk', 'Spectrum', 'Spider-Woman', 'Squirrel Girl', 'Stature'] },
  { id: 'team-champions', name: 'Champions', cardCount: 6, members: ['Angel', 'Black Widow', 'Ghost Rider (Johnny Blaze)', 'Hercules', 'Iceman (First Class)', 'Ironheart', 'Miles Morales', 'Ms. Marvel', 'Nova', 'Patriot', 'Silk'] },
  { id: 'team-illuminati', name: 'Illuminati', cardCount: 6, members: ['Black Bolt', 'Black Panther', 'Doctor Strange', 'Iron Man', 'Iron Man (Civil War)', 'Iron Man (Hulkbuster)', 'Mister Fantastic', 'Namor', 'Professor X'] },
  { id: 'team-shield', name: 'S.H.I.E.L.D.', cardCount: 6, members: ['Agent Venom', 'Black Widow', 'Captain America (Sam Wilson)', 'Captain Carter', 'Falcon', 'Maria Hill', 'Mirage', 'Mockingbird', 'Nick Fury', 'Nick Fury, Sr.', 'Quake', 'Songbird', 'Spider-Woman', 'U.S.Agent', 'War Machine', 'White Widow'] },
  { id: 'team-force-works', name: 'Force Works', cardCount: 6, members: ['Iron Man', 'Iron Man (Civil War)', 'Iron Man (Hulkbuster)', 'Maria Hill', 'Mockingbird', 'Quake', 'Scarlet Witch', 'Spider-Woman', 'U.S.Agent', 'War Machine', 'Wonder Man'] },
  { id: 'team-pro-reg', name: 'Team Iron Man Pro-Registration', cardCount: 6, members: ['Bishop', 'Black Widow', 'Blade', 'Deadpool', 'Deadpool (X-Force)', 'Doc Samson', 'Iron Man', 'Iron Man (Civil War)', 'Iron Man (Hulkbuster)', 'Iron Spider', 'Mister Fantastic', 'Sentry', 'She-Hulk', 'Songbird', 'Tigra', 'Wasp', 'Wonder Man', 'Yellowjacket'] },
  { id: 'team-secret-avengers', name: 'Team Captain America Secret Avengers', cardCount: 6, members: ['Black Panther', 'Captain America', 'Captain America (Classic)', 'Cloak', 'Dagger', 'Daredevil', 'Falcon', 'Goliath', 'Hercules', 'Hulkling', 'Human Torch', 'Invisible Woman', 'Kate Bishop', 'Luke Cage', 'Punisher', 'Spectrum', 'Spider-Man', 'Spider-Woman', 'Storm', 'Storm (Mohawk)', 'Vision', 'Wiccan'] },
  { id: 'team-xmen', name: 'X-Men', cardCount: 6, members: ['Angel', 'Archangel', 'Banshee', 'Beast', 'Beast (First Class)', 'Bishop', 'Blink', 'Colossus', 'Cyclops', 'Cyclops (First Class)', 'Dazzler', 'Emma Frost', 'Firestar', 'Forge', 'Gambit', 'Gwenpool', 'Iceman', 'Iceman (First Class)', 'Jean Grey', 'Jubilee', 'Juggernaut', 'Logan', 'Longshot', 'Magneto', 'Magneto (Age of Apocalypse)', 'Marrow', 'Marvel Girl', 'Mystique', 'Nightcrawler', 'Pixie', 'Professor X', 'Psylocke', 'Rogue', 'Storm', 'Storm (Mohawk)', 'Sunfire', 'Weapon X', 'Wolverine'] },
  { id: 'team-xforce', name: 'X-Force', cardCount: 6, members: ['Boom-Boom', 'Cable', 'Cannonball', 'Deadpool', 'Deadpool (X-Force)', 'Domino', 'Doop', 'Feral', 'Hope Summers', 'Shatterstar', 'Siryn', 'Sunspot', 'Warpath'] },
  { id: 'team-uncanny-xforce', name: 'Uncanny X-Force', cardCount: 6, members: ['Archangel', 'Deadpool', 'Deadpool (X-Force)', 'Deathlok', 'Fantomex', 'Logan', 'Psylocke', 'Spiral', 'Weapon X', 'Wolverine', 'X-23'] },
  { id: 'team-xfactor', name: 'X-Factor', cardCount: 6, members: ['Forge', 'Havok (X-Factor)', 'Multiple Man', 'Polaris', 'Quicksilver', 'Strong Guy', 'Wolfsbane'] },
  { id: 'team-new-mutants', name: 'New Mutants', cardCount: 6, members: ['Cannonball', 'Cypher', 'Darkchild', 'Legion', 'Magik', 'Mirage', 'Sunspot', 'Warlock', 'Wolfsbane', 'X-Man'] },
  { id: 'team-genx', name: 'Gen-X', cardCount: 6, members: ['Banshee', 'Chamber', 'Emma Frost', 'Husk', 'Jubilee', 'M'] },
  { id: 'team-excalibur', name: 'Excalibur', cardCount: 6, members: ['Captain Britain', 'Captain Britain (Betsy Braddock)', 'Colossus', 'Kitty Pryde', 'Meggan', 'Nightcrawler', 'Phoenix'] },
  { id: 'team-swordbearers', name: 'Swordbearers of Krakoa', cardCount: 8, members: ['Apocalypse', 'Cable', 'Captain Britain', 'Captain Britain (Betsy Braddock)', 'Cypher', 'Magik', 'Darkchild', 'Storm', 'Storm (Mohawk)', 'Wolverine', 'Logan', 'Weapon X'], specialRule: 'Remove 2 cards not associated with any Hero being used.' },
  { id: 'team-resistance-aoa', name: 'Resistance Against Apocalypse', cardCount: 6, members: ['Bishop', 'Blink', 'Magneto (Age of Apocalypse)', 'Morph', 'Sabretooth & Wildchild', 'X-Man'] },
  { id: 'team-alpha-flight', name: 'Alpha Flight', cardCount: 6, members: ['Aurora', 'Guardian', 'Northstar', 'Puck', 'Sasquatch', 'Snowbird', 'Wolverine'] },
  { id: 'team-spider-army', name: 'Spider-Army', cardCount: 6, members: ['Agent Venom', 'Black Cat', 'Cyborg Spider-Man', 'Ghost-Spider', 'Iron Spider', 'Miles Morales', 'Peni Parker', 'Scarlet Spider', 'Silk', 'Spider-Ham', 'Spider-Man', 'Spider-Man 2099', 'Spider-Man 2099 (Original Suit)', 'Spider-Man Noir', 'Spider-Punk', 'Spider-Woman', 'Superior Spider-Man', 'Symbiote Spider-Man', 'Venom'] },
  { id: 'team-ff', name: 'Fantastic Four', cardCount: 6, members: ['Human Torch', 'Invisible Woman', 'Mister Fantastic', 'The Thing'] },
  { id: 'team-wakandans', name: 'Wakandans', cardCount: 6, members: ['Black Panther', 'Black Panther (Shuri)', 'Okoye', 'Shuri', 'Winter Soldier'] },
  { id: 'team-asgardians', name: 'Asgardians & Allies', cardCount: 6, members: ['Beta Ray Bill', 'Korg', 'Loki', 'Mighty Thor', 'Thor', 'Valkyrie'] },
  { id: 'team-gotg', name: 'Guardians of the Galaxy', cardCount: 6, members: ['Adam Warlock', 'Cosmic Ghost Rider', 'Drax', 'Gamora', 'Gladiator', 'Groot', 'Mantis', 'Nebula', 'Nova Prime', 'Phyla-Vell', 'Quasar', 'Rocket', 'Star-Lord'] },
  { id: 'team-infinity-watch', name: 'Infinity Watch', cardCount: 7, members: ['Adam Warlock', 'Black Widow', 'Captain Marvel', 'Doctor Strange', 'Drax', 'Gamora', 'Moondragon', 'Star-Lord'] },
  { id: 'team-starjammers', name: 'Starjammers', cardCount: 6, members: ["Ch'od", 'Corsair', 'Havok', 'Hepzibah', 'Lilandra', 'Polaris', 'Raza'] },
  { id: 'team-inhumans', name: 'Inhumans', cardCount: 6, members: ['Black Bolt', 'Crystal', 'Gorgon', 'Karnak', 'Lockjaw', 'Medusa', 'Moon Girl & Devil Dinosaur', 'Ms. Marvel', 'Triton'] },
  { id: 'team-defenders-manhattan', name: 'Defenders (Manhattan)', cardCount: 7, members: ['Daredevil', 'Iron Fist', 'Jessica Jones', 'Luke Cage'], specialRule: 'Optimized for 4-Hero games.' },
  { id: 'team-defenders', name: 'Defenders', cardCount: 6, members: ['Beast', 'Beast (First Class)', 'Black Knight', 'Black Panther', 'Daredevil', 'Doctor Strange', 'Elsa Bloodstone', 'Ghost Rider (Johnny Blaze)', 'Gladiator Hulk', 'Howard the Duck', 'Hulk', 'Mirage', 'Mister Fantastic', 'Namor', 'Nova (Frankie Raye)', 'Nova Prime', 'Silver Surfer', 'U.S.Agent', 'Valkyrie', 'Yondu'] },
  { id: 'team-marvel-knights', name: 'Marvel Knights', cardCount: 6, members: ['Black Widow', 'Dagger', 'Daredevil', 'Luke Cage', 'Moon Knight', 'Shang-Chi'] },
  { id: 'team-midnight-sons', name: 'Midnight Sons', cardCount: 6, members: ['Blade', 'Darkchild', 'Doctor Strange', 'Elsa Bloodstone', 'Ghost Rider (Johnny Blaze)', 'Iron Fist', 'Man-Thing', 'Moon Knight', 'Morbius', 'Werewolf by Night', 'Wong'] },
  { id: 'team-thunderbolts', name: "Red Hulk's Thunderbolts", cardCount: 6, members: ['Agent Venom', 'Deadpool', 'Deadpool (X-Force)', 'Elektra', 'Ghost Rider (Johnny Blaze)', 'Punisher', 'Red Hulk'] },
  { id: 'team-deadpool', name: 'Deadpool Team-Up', cardCount: 6, members: ['Bob', 'Cable', 'Deadpool', 'Deadpool (X-Force)', 'Domino', 'Elsa Bloodstone', 'Lady Deadpool', 'Wolverine'] },
];
