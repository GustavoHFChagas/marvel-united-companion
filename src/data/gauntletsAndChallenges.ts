export interface GauntletMode {
  id: string;
  name: string;
  season: 'S1' | 'S2' | 'S3';
  summary: string;
  stages: string[];
  specialRules: string[];
  villainIds: string[];
}

export interface ChallengeRule {
  id: string;
  name: string;
  source: string;
  players: string;
  setup: string;
  rules: string;
}

export interface ReferenceCard {
  id: string;
  category: 'complication' | 'training' | 'battle-plan' | 'super-villain' | 'super-hero';
  name: string;
  tag?: string;
  text: string;
}

export const GAUNTLET_MODES: GauntletMode[] = [
  {
    id: 'gauntlet-infinity',
    name: 'The Infinity Gauntlet',
    season: 'S1',
    summary: 'Campanha épica de até 4 jogos: 3 Infinity Battles contra os Filhos de Thanos para impedir as Joias do Infinito e desbloquear Power-Ups, seguidas da batalha final contra Thanos.',
    stages: [
      'Infinity Battle 1: Black Dwarf / Corvus Glaive / Ebony Maw / Proxima Midnight',
      'Infinity Battle 2: Segundo Filho de Thanos',
      'Infinity Battle 3: Terceiro Filho de Thanos',
      'Final Game: Thanos (6 Thanos Locations + Infinity Stones)',
    ],
    specialRules: [
      'Infinity Stones não impedidas entram no deck de Master Plan de Thanos.',
      'Power-Up! Cards preenchidas nas Infinity Battles dão bônus permanentes contra Thanos.',
      'Heróis nocauteados contra Thanos são eliminados e substituídos.',
    ],
    villainIds: ['corvus-glaive', 'proxima-midnight', 'ebony-maw', 'thanos'],
  },
  {
    id: 'gauntlet-sinister6-s1',
    name: 'Return of the Sinister Six',
    season: 'S1',
    summary: 'Enfrente os 6 membros do Sexteto Sinistro simultaneamente em um único tabuleiro central com Weak Spot cards.',
    stages: ['Batalha Única: Kraven, Sandman, Electro, Vulture, Doctor Octopus, Mysterio'],
    specialRules: [
      'Sem Missões padrão: use o Dashboard central do Sinister Six + Weak Spot cards.',
      'Overflow compra 1 Master Plan card virada para baixo na Storyline.',
      'Mysterio força cartas aleatórias com Crisis tokens; Vulture bloqueia dano usando Civilian/Thug.',
    ],
    villainIds: ['green-goblin', 'doctor-octopus', 'electro', 'kraven-the-hunter', 'mysterio', 'sandman', 'vulture'],
  },
  {
    id: 'gauntlet-horsemen',
    name: 'The Horsemen of Apocalypse',
    season: 'S2',
    summary: 'Prelúdio em 4 etapas enfrentando Famine, War, Pestilence e Death antes da batalha final contra Apocalypse.',
    stages: ['1. Famine -> 2. War -> 3. Pestilence -> 4. Death', 'Final: Battle Against Apocalypse'],
    specialRules: [
      'Sem Missões; sempre Under Pressure; Cavaleiros não sofrem dano.',
      'Famine/War/Pestilence vencem imediatamente se 1 Herói for KO’d ou se 3+ Locais lotarem.',
      'Heróis nocauteados por Death retornam na batalha final contra Apocalypse.',
    ],
    villainIds: ['famine', 'war', 'pestilence', 'death', 'apocalypse'],
  },
  {
    id: 'gauntlet-phoenix5',
    name: 'Phoenix Five',
    season: 'S2',
    summary: 'Campanha sequencial de 5 jogos (ou Best-of-5 no modo Super Villain) contra o Quinteto Fênix, acumulando efeitos de BAM!.',
    stages: ['1. Namor', '2. Colossus', '3. Magik', '4. Emma Frost', '5. Cyclops'],
    specialRules: [
      'Cada vilão derrotado fica sob o próximo, somando seu [BAM!] e +1 de Vida.',
      'Substitua 1 Threat por Phoenix Force Threat por vilão derrotado + Missão Train Hope.',
    ],
    villainIds: ['namor', 'colossus', 'magik', 'emma-frost', 'cyclops'],
  },
  {
    id: 'gauntlet-galactus',
    name: 'The Coming of Galactus & Heralds',
    season: 'S3',
    summary: 'Dois modos cósmicos: enfrente os 4 Arautos em sequência rotativa (Heralds of Galactus) ou impeça Galactus de devorar a Terra completando as Missões Stop Galactus.',
    stages: [
      'Modo Heralds: Firelord, Air-Walker, Terrax, Nova (slots 1–4)',
      'Modo Galactus: 8 Missões Stop Galactus até Convince Galactus to Spare Earth',
    ],
    specialRules: [
      'Galactus não pode ser atacado diretamente e gira no sentido horário.',
      'Modo Heralds suporta Modular Heralds (qualquer 4 vilões diferentes).',
    ],
    villainIds: ['galactus', 'firelord', 'air-walker', 'terrax', 'nova'],
  },
  {
    id: 'gauntlet-max-carnage',
    name: 'Sinister Six (Maximum Carnage)',
    season: 'S3',
    summary: 'Novo Sexteto Sinistro (Morbius, Shriek, Scream, Doppelganger, Demogoblin, Scorpion) com suporte modular Sinister Six Assembled.',
    stages: ['Batalha Única: New Sinister Six / Sinister Six Assembled'],
    specialRules: [
      'Os 2 vilões não-derrotados no topo da carta de Master Plan ativam no turno.',
      'Compatível com Carnage Challenge (Dark Carnage + Dado do Carnage + Infection tokens).',
    ],
    villainIds: ['morbius', 'shriek', 'scream', 'carnage'],
  },
  {
    id: 'gauntlet-civil-war',
    name: 'Civil War (Clash of Heroes & Registration Clash)',
    season: 'S3',
    summary: 'Dois modos PvP (2v2 ou 3v3): Clash of Heroes (6 rodadas por pontos/Population) e Registration Clash (The Vault / Cell cards).',
    stages: ['Clash of Heroes: 6 Rounds com Event Deck', 'Registration Clash: 2 jogos ida/volta trocando times'],
    specialRules: [
      'Use Shield tokens para evitar descarte de dano; Public Endorsement para controlar Locais.',
      'Incompatível com Companions; Team Decks funcionam de forma independente por time.',
    ],
    villainIds: ['iron-man', 'captain-america'],
  },
];

export const CHALLENGES: ChallengeRule[] = [
  { id: 'ch-moderate', name: 'Moderate Challenge', source: 'Core Boxes', players: '1–4', setup: 'Cada Herói remove 1 carta [Wild] do próprio baralho.', rules: 'Aumenta a dificuldade base reduzindo coringas.' },
  { id: 'ch-hard', name: 'Hard Challenge', source: 'Core Boxes', players: '1–4', setup: 'Cada Herói remove 1 carta [Wild][Wild] do próprio baralho.', rules: 'Dificuldade difícil.' },
  { id: 'ch-heroic', name: 'Heroic Challenge', source: 'Core Boxes', players: '1–4', setup: 'Cada Herói remove as cartas [Wild] e [Wild][Wild].', rules: 'Dificuldade máxima.' },
  { id: 'ch-planb', name: 'Plan B Challenge', source: 'Guardians of the Galaxy', players: '1–4', setup: 'Substitua as 3 Missões base pelas 3 Missões Plan B.', rules: 'Vence ao derrotar o Vilão OU ao completar todas as 3 Missões Plan B.' },
  { id: 'ch-endangered', name: 'Endangered Locations', source: 'Rise of the Black Panther', players: '1–4', setup: 'Conecte cada Herói a 1 Local com fichas de Local Ameaçado.', rules: 'Overflow em um Local Ameaçado causa 1 de dano ao Herói correspondente.' },
  { id: 'ch-secret-id', name: 'Secret Identity Challenge', source: 'Enter the Spider-Verse', players: '1–4', setup: 'Coloque 3 fichas de Jornalista nos Locais.', rules: 'Ações que não sejam [Move] com Jornalista dão 1 ficha de Exposição; com 3, sofre 1 dano e joga a próxima carta virada para baixo.' },
  { id: 'ch-traitor', name: 'Traitor Challenge', source: 'Tales of Asgard', players: '3–4', setup: 'Distribua cartas de Allegiance (1 Traitor) + fichas de Segredo.', rules: 'Após 2 Missões, votam no Traidor; o Traidor passa a controlar o Vilão.' },
  { id: 'ch-takeover', name: 'Takeover / Brutal Takeover', source: 'Fantastic Four', players: '1–4', setup: 'Coloque a carta Takeover (9 ou 6 espaços).', rules: 'Tokens excedentes após Overflow vão para a carta; se encher, os Heróis perdem.' },
  { id: 'ch-hazardous', name: 'Hazardous Locations', source: 'X-Force', players: '1–4', setup: 'Inclua 3 Locais Perigosos (ícone de mão preta).', rules: 'Terminar o turno em Local Perigoso sem Ameaça obriga a resolver seu efeito negativo.' },
  { id: 'ch-sentinel', name: 'Sentinel I / II / III', source: 'Days of Future Past', players: '1–4', setup: 'Adicione 1 Sentinela ao jogo.', rules: 'Sentinela ativa após cada turno de Herói; Vilão não sofre dano até o Sentinela ser derrotado.' },
  { id: 'ch-deadpool', name: 'Deadpool Chaos Challenge', source: 'Deadpool', players: '1–4', setup: 'Embaralhe 24 cartas Deadpool Chaos.', rules: 'Sempre que Herói ou Vilão terminar no Local do Deadpool, compre e resolva 1 carta Chaos.' },
  { id: 'ch-finfangfoom', name: 'Fin Fang Foom Challenge', source: 'Multiverse Promos', players: '1–4', setup: 'Substitua 1 Ameaça aleatória por Fin Fang Foom (Dormant).', rules: 'Com 3 Crisis tokens, acorda como Capanga gigante.' },
  { id: 'ch-complications', name: 'Complications Challenge', source: 'Annihilation', players: '1–4', setup: 'Insira 4 cartas Complication aleatórias no Master Plan (após 1ª, 3ª, 5ª e 7ª).', rules: 'Ficam ativas até cumprirem sua condição Discard When.' },
  { id: 'ch-carnage', name: 'Carnage Challenge', source: 'Maximum Carnage', players: '1–4', setup: 'Coloque 6 fichas de Infecção e o Dado do Carnage.', rules: 'Dark Carnage infecta Locais antes dos turnos do Vilão; se o Vilão cair antes dele, assume como Vilão Principal.' },
  { id: 'ch-winterguard', name: 'Winter Guard / Titania & Absorbing Man', source: 'Multiverse Promos', players: '1–4', setup: 'Regras de campanha dupla ou Ameaça extra.', rules: 'Winter Guard encadeia com Crimson Dynamo; Titania/Absorbing Man entra após a 1ª Ameaça removida.' },
];

export const REFERENCE_CARDS: ReferenceCard[] = [
  // Complications (12)
  { id: 'comp-1', category: 'complication', name: 'It Was Just a Decoy', tag: 'Discard: 2 Threats cleared in 1 turn', text: 'End of Villain turn: if <= 3 Threats in play, bring 1 cleared Threat back.' },
  { id: 'comp-2', category: 'complication', name: 'Unexpected Twist', tag: 'Discard: Discard 2 tokens or 2 cards', text: 'End of Villain turn: accelerate next Villain turn by 1 card.' },
  { id: 'comp-3', category: 'complication', name: 'They Found Our Weak Spot', tag: 'Discard: A Hero is KO’d', text: 'Villain damage is unpreventable and [BAM!] cannot be canceled.' },
  { id: 'comp-4', category: 'complication', name: 'Travel Light', tag: 'Discard: All Missions completed', text: 'Heroes cannot have more than 1 Action token at any time.' },
  { id: 'comp-5', category: 'complication', name: 'Looking for the Right Tool', tag: 'Discard: Spend 2 [Heroic] opposite Villain', text: 'Must spend 1 [Heroic] in Villain Location before damaging them.' },
  { id: 'comp-6', category: 'complication', name: 'Hired Thugs', tag: 'Discard: Defeat 3+ [Thug] in 1 turn', text: 'Each Master Plan adding [Thug] adds +1 [Thug] in Villain Location.' },
  { id: 'comp-7', category: 'complication', name: 'Too Much to Handle', tag: 'Discard: Rescue 3+ [Civilian] in 1 turn', text: 'Each Overflow deals 1 damage to 1 Hero in any Location.' },
  { id: 'comp-8', category: 'complication', name: 'Kidnapped', tag: 'Discard: 3+ [Civilian] here at end of turn', text: 'Rescued [Civilian] are placed here instead of Mission.' },
  { id: 'comp-9', category: 'complication', name: 'Prison Break', tag: 'Discard: 3+ [Thug] here at end of turn', text: 'Defeated [Thug] are placed here instead of Mission.' },
  { id: 'comp-10', category: 'complication', name: 'Side Maneuver', tag: 'Discard: Heroes adjacent or all opposite', text: 'Villain [BAM!] also deals 1 damage to 1 Hero in opposite Location.' },
  { id: 'comp-11', category: 'complication', name: 'Tougher Than They Look', tag: 'Discard: Defeat 2+ [Thug] in 1 turn', text: 'Heroes must forfeit 1 [Attack] action during their turn.' },
  { id: 'comp-12', category: 'complication', name: 'Show of Force', tag: 'Discard: End turn with Villain & play random', text: 'Villain entering Location with 1 lone Hero forces token discard or 1 damage.' },

  // Danger Room Training Cards (12)
  { id: 'tr-1', category: 'training', name: 'Extra Villain Damage', tag: 'PERMANENT', text: 'Deal 1 extra damage to a Villain you dealt at least 1 damage to this turn.' },
  { id: 'tr-2', category: 'training', name: 'Tactical Draw', tag: 'DISCARD', text: 'Draw 2 cards. Then, discard 1 card to the bottom of your deck.' },
  { id: 'tr-3', category: 'training', name: 'Add Heroic Symbol', tag: 'DISCARD', text: "Add 1 [Heroic] symbol to the bottom of the card you're currently playing." },
  { id: 'tr-4', category: 'training', name: 'Add Move Symbol', tag: 'DISCARD', text: "Add 1 [Move] symbol to the bottom of the card you're currently playing." },
  { id: 'tr-5', category: 'training', name: 'Heroic -> Extra Attack', tag: 'PERMANENT', text: 'If you used [Heroic] before [Attack] this turn, gain an extra [Attack] action.' },
  { id: 'tr-6', category: 'training', name: 'Crisis Cleanse', tag: 'DISCARD', text: 'Draw 1 card and discard 1 Crisis token from anywhere.' },
  { id: 'tr-7', category: 'training', name: 'Add Attack Symbol', tag: 'DISCARD', text: "Add 1 [Attack] symbol to the bottom of the card you're currently playing." },
  { id: 'tr-8', category: 'training', name: 'Push Villain', tag: 'PERMANENT', text: 'At end of turn in same Location as Villain, move them to an adjacent Location.' },
  { id: 'tr-9', category: 'training', name: 'Team Mobility', tag: 'PERMANENT', text: 'When you use [Move], you may take another Hero in your Location with you.' },
  { id: 'tr-10', category: 'training', name: 'Henchman Hunter', tag: 'PERMANENT', text: 'Deal 2 extra damage to a Henchman you dealt at least 1 damage to this turn.' },
  { id: 'tr-11', category: 'training', name: 'Attack -> Extra Heroic', tag: 'PERMANENT', text: 'If you used [Attack] before [Heroic] this turn, gain an extra [Heroic] action.' },
  { id: 'tr-12', category: 'training', name: 'Threat Prep', tag: 'PERMANENT', text: 'At start of turn, add 1 Action token of your choice to a Threat in your Location.' },

  // Battle Plan Cards (Commander Solo Mode, 12)
  { id: 'bp-1', category: 'battle-plan', name: 'Calling for Help', tag: 'Blue [2]', text: 'When playing a Supporting Hero card, automatically rescue 1 [Civilian] in your Location.' },
  { id: 'bp-2', category: 'battle-plan', name: 'High Mobility', tag: 'Blue [2]', text: 'When playing a Supporting Hero card, move your Hero to the opposite Location.' },
  { id: 'bp-3', category: 'battle-plan', name: 'Let the Villain Talk', tag: 'Blue [2]', text: 'When taking damage, accelerate next Villain turn by 1 to avoid discarding last card.' },
  { id: 'bp-4', category: 'battle-plan', name: 'Saving a Friend', tag: 'Blue [2]', text: 'Forfeit Supporting Hero actions/effects to draw until you have 3 cards in hand.' },
  { id: 'bp-5', category: 'battle-plan', name: 'No Time for Thugs', tag: 'Blue [2]', text: 'When playing a Supporting Hero card, automatically defeat 1 [Thug] in your Location.' },
  { id: 'bp-6', category: 'battle-plan', name: 'Heroic Leaning', tag: 'Yellow [1]', text: 'Supporting Hero cards with [Heroic] at bottom give +1 extra Action.' },
  { id: 'bp-7', category: 'battle-plan', name: 'Better Preparation', tag: 'Yellow [1]', text: 'Forfeit Supporting Hero actions/effects to gain 2 [Wild] tokens.' },
  { id: 'bp-8', category: 'battle-plan', name: 'Quick Reactions', tag: 'Yellow [1]', text: 'Supporting Hero cards with NO [Move] at bottom give 1 [Move] Action.' },
  { id: 'bp-9', category: 'battle-plan', name: 'Power Restoration', tag: 'Yellow [1]', text: 'Forfeit Supporting Hero actions/effects to flip up to 2 facedown Hero cards faceup.' },
  { id: 'bp-10', category: 'battle-plan', name: 'Change of Plan', tag: 'Yellow [1]', text: 'End of Villain turn: cycle both Supporting Hero cards in display.' },
  { id: 'bp-11', category: 'battle-plan', name: 'Mutual Support', tag: 'Yellow [1]', text: 'Once per turn, forfeit 1 [Wild] to discard 1 Crisis token from Hero or Location.' },
  { id: 'bp-12', category: 'battle-plan', name: 'Well Armed', tag: 'Yellow [1]', text: 'Supporting Hero cards with [Attack] at bottom give +1 extra Action.' },
];
