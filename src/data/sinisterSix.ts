export interface SinisterSixMember {
  id: string;
  name: string;
  box: 'S1' | 'S3';
  health: string;
  bam: string;
  weakSpot: string;
}

export const SINISTER_SIX_MEMBERS: SinisterSixMember[] = [
  { id: 'kraven', name: 'Kraven', box: 'S1', health: '2P:2 | 3P:3 | 4P:4', bam: 'Deal 2 damage to the first lone Hero going clockwise from Kraven (or add [Civilian]/[Thug]).', weakSpot: '[Attack] [Attack] [Heroic]' },
  { id: 'sandman', name: 'Sandman', box: 'S1', health: '2P:2 | 3P:3 | 4P:4', bam: 'Sandman gains 1 Health (may go above starting) & deals 1 damage to each Hero in his Location.', weakSpot: '[Attack] [Heroic] [Move]' },
  { id: 'electro', name: 'Electro', box: 'S1', health: '2P:2 | 3P:3 | 4P:4', bam: 'Deal 1 damage to each Hero in both Locations adjacent to Electro.', weakSpot: '[Attack] [Heroic] [Move]' },
  { id: 'vulture', name: 'Vulture', box: 'S1', health: '2P:2 | 3P:3 | 4P:4', bam: 'Move all [Civilian]/[Thug] tokens in Vulture’s Location to his dashboard.', weakSpot: '[Heroic] [Move] [Move]' },
  { id: 'doctor-octopus', name: 'Doctor Octopus', box: 'S1', health: '2P:2 | 3P:3 | 4P:4', bam: 'Place 1 Crisis token here, then deal 1 damage to each Hero in all Locations with Crisis tokens.', weakSpot: '[Attack] [Attack] [Heroic]' },
  { id: 'mysterio', name: 'Mysterio', box: 'S1', health: '2P:2 | 3P:3 | 4P:4', bam: 'Give 1 Crisis token to each Hero in Mysterio’s Location.', weakSpot: '[Heroic] [Heroic] [Move]' },
  { id: 'green-goblin', name: 'Green Goblin', box: 'S1', health: '2P:2 | 3P:3 | 4P:4', bam: 'Deal 1 damage to each Hero in Location; if Weak Spot not cleared, remove all Action tokens.', weakSpot: '[Attack] [Heroic] [Move]' },
  { id: 'venom', name: 'Venom', box: 'S1', health: '2P:2 | 3P:3 | 4P:4', bam: 'Deal 1 damage to each Hero and Villain (if vulnerable) in Location; each Hero takes 1 Crisis token.', weakSpot: '[Attack] [Attack] [Move]' },
  { id: 'carnage', name: 'Carnage', box: 'S1', health: '2P:2 | 3P:3 | 4P:4', bam: 'Place 1 Crisis token here. Villainous Plot: 5 Crisis tokens here = Heroes lose.', weakSpot: '[Attack] [Attack] [Attack]' },
  { id: 'rhino', name: 'Rhino', box: 'S1', health: '2P:2 | 3P:3 | 4P:4', bam: 'Deal damage to each Hero in Rhino’s Location equal to Locations he entered this turn.', weakSpot: '[Attack] [Attack] [Heroic]' },
  { id: 'shriek', name: 'Shriek', box: 'S3', health: '2P:2 | 3P:3 | 4P:4', bam: 'Deal 1 damage to 1 Hero in Shriek’s Location, then move them 1 Location away.', weakSpot: '[Attack] [Heroic] [Move]' },
  { id: 'doppelganger', name: 'Doppelganger', box: 'S3', health: '2P:2 | 3P:3 | 4P:4', bam: 'Deal 1 damage to each Hero in Doppelganger’s Location.', weakSpot: '[Heroic] [Heroic] [Move]' },
  { id: 'demogoblin', name: 'Demogoblin', box: 'S3', health: '2P:2 | 3P:3 | 4P:4', bam: 'Deal 1 damage to each Hero in both Locations adjacent to Demogoblin.', weakSpot: '[Heroic] [Move] [Move]' },
  { id: 'scorpion', name: 'Scorpion', box: 'S3', health: '2P:2 | 3P:3 | 4P:4', bam: 'Give 1 Crisis token and deal 1 damage to 1 Hero in Scorpion’s Location.', weakSpot: '[Heroic] [Heroic] [Heroic]' },
  { id: 'scream', name: 'Scream', box: 'S3', health: '2P:2 | 3P:3 | 4P:4', bam: 'Deal 2 damage to 1 Hero in Scream’s Location, then 1 damage to a different Hero there.', weakSpot: '[Heroic] [Heroic] [Move]' },
  { id: 'morbius', name: 'Morbius', box: 'S3', health: '2P:2 | 3P:3 | 4P:4', bam: 'Deal 1 damage to 1 Hero in Location; if damaged, Morbius recovers 1 Health (else add [Civilian]/[Thug]).', weakSpot: '[Attack] [Attack] [Heroic]' },
  { id: 'morlun', name: 'Morlun', box: 'S3', health: '2P:2 | 3P:3 | 4P:4', bam: 'Deal 2 damage to 1 Hero in Morlun’s Location; if KO’d, Morlun gains 2 Health.', weakSpot: '[Attack] [Attack] [Heroic]' },
  { id: 'spot', name: 'Spot', box: 'S3', health: '2P:2 | 3P:3 | 4P:4', bam: 'Move clockwise to first Location with Heroes, deal 1 damage to 1 Hero, then move opposite.', weakSpot: '[Heroic] [Move] [Move]' },
  { id: 'shocker', name: 'Shocker', box: 'S3', health: '2P:2 | 3P:3 | 4P:4', bam: 'Deal 1 damage to 1 Hero in each adjacent Location; damaged Heroes treat Special Effects as blank.', weakSpot: '[Attack] [Heroic] [Move]' },
  { id: 'chameleon', name: 'Chameleon', box: 'S3', health: '2P:1 | 3P:1 | 4P:1', bam: 'Until next Villain turn, Chameleon cannot be damaged if there are [Civilian]/[Thug] in his Location.', weakSpot: '[Heroic] [Heroic] [Move]' },
  { id: 'lizard', name: 'Lizard', box: 'S3', health: '2P:2 | 3P:3 | 4P:4', bam: 'Deal 1 unpreventable damage to 1 Hero in any Location.', weakSpot: '[Attack] [Attack] [Move]' },
  { id: 'hobgoblin', name: 'Hobgoblin', box: 'S3', health: '2P:2 | 3P:3 | 4P:4', bam: 'Deal 1 damage to each Hero in both adjacent Locations (can take 1 Crisis to prevent).', weakSpot: '[Attack] [Heroic] [Move]' },
];

export const CLASSIC_S6_IDS = ['kraven', 'sandman', 'electro', 'vulture', 'doctor-octopus', 'mysterio'];
export const NEW_S6_IDS = ['shriek', 'doppelganger', 'demogoblin', 'scorpion', 'scream', 'morbius'];
