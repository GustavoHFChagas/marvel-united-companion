import { ThemeTag } from '../types/marvel';

export interface CompanionCard {
  name: string;
  symbol: string;
  effect: string;
}

export interface Companion {
  id: string;
  name: string;
  kind: 'pet' | 'symbiote';
  themes: ThemeTag[];
  restriction?: string;
  cards: CompanionCard[];
}

export const PET_COMPANIONS: Companion[] = [
  {
    id: 'pet-alligator-loki',
    name: 'Alligator Loki',
    kind: 'pet',
    themes: ['asgard', 'multiverse', 'mystic'],
    cards: [
      { name: 'Snap', symbol: '[Move]', effect: "Unpreventable [Attack] in Alligator Loki's Location." },
      { name: 'Intrigue', symbol: '[Move]', effect: "Next Villain turn, redirect 1 damage to another target in Alligator Loki's Location." },
      { name: 'Cheating', symbol: '[Wild]', effect: 'Steal an Action token from a Hero in his Location OR gain 1 [Wild] if with a Villain/Henchman.' },
    ],
  },
  {
    id: 'pet-cosmo',
    name: 'Cosmo',
    kind: 'pet',
    themes: ['cosmic'],
    cards: [
      { name: 'Telekinesis', symbol: '[Heroic]', effect: "Each Hero in Cosmo's Location may turn 1 facedown Hero card in Storyline faceup." },
      { name: 'Mental Sedation', symbol: '[Heroic]', effect: "Attach a Stunned token to a Villain or Henchman in Cosmo's Location (cancels next BAM!)." },
      { name: 'No More Mr. Nice Dog', symbol: '[Attack]', effect: "Next Villain turn, for each damage taken by Heroes in Cosmo's Location, immediately [Heroic] or [Attack] there." },
    ],
  },
  {
    id: 'pet-goose',
    name: 'Goose',
    kind: 'pet',
    themes: ['cosmic', 'avengers'],
    cards: [
      { name: 'Tentacle Protrusion', symbol: '[Move]', effect: "[Attack] against up to 2 different targets in Goose's Location." },
      { name: 'Overwhelming Cuteness', symbol: '[Heroic]', effect: "Next Villain turn, BAM! effects of Villains and Henchmen in Goose's Location are canceled." },
      { name: 'Pocket Dimension', symbol: '[Wild]', effect: "Heroes in Goose's Location can't be forced to discard Action tokens and may gain 1 token if ending turn there." },
    ],
  },
  {
    id: 'pet-lockheed',
    name: 'Lockheed',
    kind: 'pet',
    themes: ['x-men', 'cosmic'],
    restriction: 'Kitty Pryde can only use Lockheed as a Companion. No other Hero can use him if she is in play.',
    cards: [
      { name: 'Piloting Skills', symbol: '[Move]', effect: "If ending turn in Lockheed's Location, move with him to any Location and use its End of Turn effect." },
      { name: 'Fire Breathing', symbol: '[Attack]', effect: "[Attack] in Lockheed's Location." },
      { name: 'Smoke Breathing', symbol: '[Move]', effect: "Next Villain turn, each Hero in Lockheed's Location ignores 1 damage." },
    ],
  },
  {
    id: 'pet-redwing',
    name: 'Redwing',
    kind: 'pet',
    themes: ['avengers', 'hydra-aim'],
    cards: [
      { name: 'Telepathic Link', symbol: '[Move]', effect: 'Move Redwing 1 Location. Then, [Heroic] or [Attack] in his Location.' },
      { name: 'Scouting', symbol: '[Move]', effect: "If Redwing is in the Villain's Location, reveal the top card of the Master Plan deck." },
      { name: 'Helping Wings', symbol: '[Move]', effect: "[Heroic] and [Attack], one in your and the other in Redwing's Location." },
    ],
  },
  {
    id: 'pet-throg',
    name: 'Throg',
    kind: 'pet',
    themes: ['asgard', 'avengers'],
    cards: [
      { name: 'Frogjolnir', symbol: '[Move]', effect: "[Attack][Attack] against a single target in Throg's Location." },
      { name: 'Leap On', symbol: '[Move]', effect: 'Move Throg 1 Location. Then, [Attack] in his Location.' },
      { name: 'Worthy', symbol: '[Wild]', effect: 'Move Throg 1 Location. Then, [Heroic] in his Location.' },
    ],
  },
  {
    id: 'pet-jeff',
    name: 'Jeff',
    kind: 'pet',
    themes: ['x-men', 'nyc-street', 'multiverse'],
    cards: [
      { name: 'Razor-Sharp Teeth', symbol: '[Move]', effect: "[Attack] in Jeff's Location." },
      { name: 'Insatiable Hunger', symbol: '[Move]', effect: "MUST discard leftmost [Thug] or [Civilian] in Jeff's Location and each Location he enters this turn." },
      { name: 'Jump the Shark', symbol: '[Attack]', effect: 'Move Jeff 1 Location. Then, [Attack] in his Location.' },
    ],
  },
];

export const SYMBIOTE_COMPANIONS: Companion[] = [
  {
    id: 'sym-agony',
    name: 'Agony',
    kind: 'symbiote',
    themes: ['spider-verse', 'nyc-street'],
    cards: [
      { name: 'Regeneração Ácida', symbol: '[Attack]', effect: 'Próximo turno do Vilão: se um Vilão/Capanga causar dano a você, cause 1 de dano inevitável de volta.' },
      { name: 'Absorção Química', symbol: '[Heroic]', effect: 'Próximo turno do Vilão: se for alvo de [BAM!], ganhe 1 ficha [Wild] e ignore o 1º dano.' },
      { name: 'Regeneração Simbionte', symbol: '[Move]', effect: 'Próximo turno do Vilão: se for forçado a descartar a última carta da mão, compre 1 carta primeiro.' },
    ],
  },
  {
    id: 'sym-lasher',
    name: 'Lasher',
    kind: 'symbiote',
    themes: ['spider-verse', 'nyc-street'],
    cards: [
      { name: 'Tentáculos de Chicote', symbol: '[Attack]', effect: 'Vire para baixo outra carta do Lasher no Enredo para realizar [Move][Move].' },
      { name: 'Armadilha Simbionte', symbol: '[Heroic]', effect: 'Anexe ficha de Atordoamento a um Vilão/Capanga em seu Local (cancela o próximo [BAM!]).' },
      { name: 'Aperfeiçoamento Simbionte', symbol: '[Wild]', effect: '[Attack] em um Local adjacente. Se fizer isso, jogue sua próxima carta aleatoriamente.' },
    ],
  },
  {
    id: 'sym-phage',
    name: 'Phage',
    kind: 'symbiote',
    themes: ['spider-verse', 'nyc-street'],
    cards: [
      { name: 'Aperfeiçoamento Simbionte', symbol: '[Wild]', effect: '[Attack]. Se fizer isso, jogue sua próxima carta aleatoriamente.' },
      { name: 'Lâminas Simbiontes', symbol: '[Move]', effect: '[Attack]. Todo dano que você causar neste turno é inevitável.' },
      { name: 'Faça Algo Bom com os Simbiontes', symbol: '[Heroic]', effect: 'Vire para baixo outra carta do Phage no Enredo para realizar [Heroic][Heroic].' },
    ],
  },
  {
    id: 'sym-riot',
    name: 'Riot',
    kind: 'symbiote',
    themes: ['spider-verse', 'nyc-street'],
    cards: [
      { name: 'Investida Furiosa', symbol: '[Move]', effect: 'Neste turno, trate símbolos [Move] como símbolos [Attack].' },
      { name: 'Martelo Simbionte', symbol: '[Move]', effect: 'Vire para baixo outra carta do Riot no Enredo para realizar [Attack][Attack].' },
      { name: 'Aperfeiçoamento Simbionte', symbol: '[Wild]', effect: '[Attack]. Se fizer isso, jogue sua próxima carta aleatoriamente.' },
    ],
  },
  {
    id: 'sym-venomized',
    name: 'Venomized',
    kind: 'symbiote',
    themes: ['spider-verse', 'cosmic'],
    cards: [
      { name: 'Rastreamento', symbol: '[Attack]', effect: 'Você pode se mover para qualquer Local e [Attack] lá.' },
      { name: 'Aprimoramento Simbiótico', symbol: '[Attack]', effect: '[Move] [Attack]' },
      { name: 'Regeneração', symbol: '[Move]', effect: 'Você pode comprar cartas até ter 3 cartas na sua mão.' },
    ],
  },
];
