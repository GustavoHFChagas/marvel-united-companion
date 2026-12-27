export type Season = 'S1' | 'S2' | 'S3';

export type ThemeTag =
  | 'avengers'
  | 'nyc-street'
  | 'spider-verse'
  | 'x-men'
  | 'cosmic'
  | 'asgard'
  | 'wakanda'
  | 'mystic'
  | 'multiverse'
  | 'hydra-aim'
  | 'fantastic-four'
  | 'apocalypse'
  | 'gamma';

export const THEME_LABELS: Record<ThemeTag, string> = {
  avengers: 'Avengers & S.H.I.E.L.D.',
  'nyc-street': 'NYC & Street-Level',
  'spider-verse': 'Spider-Verse',
  'x-men': 'X-Men & Mutants',
  cosmic: 'Cosmic & Space',
  asgard: 'Asgard & Nine Realms',
  wakanda: 'Wakanda',
  mystic: 'Mystic & Supernatural',
  multiverse: 'Multiverse & Time',
  'hydra-aim': 'Hydra, A.I.M. & Espionage',
  'fantastic-four': 'Fantastic Four',
  apocalypse: 'Apocalypse & Horsemen',
  gamma: 'Gamma & Sakaar',
};

export interface Expansion {
  id: string;
  name: string;
  season: Season;
  type: 'core' | 'retail' | 'ks-box' | 'ks-promo';
}

export interface LocationItem {
  id: string;
  name: string;
  expansionId: string;
  themes: ThemeTag[];
  effect?: string;
}

export interface Villain {
  id: string;
  name: string;
  expansionId: string;
  themes: ThemeTag[];
  /** Locations strongly tied to this villain's lore or box */
  signatureLocationIds?: string[];
  /** Heroes with strong comic rivalry or story ties */
  nemesisHeroIds?: string[];
  /** Notable comic arcs for display in the hero pool */
  comicArcs?: string[];
}

export interface Hero {
  id: string;
  name: string;
  expansionId: string;
  themes: ThemeTag[];
  affiliations: string[];
  isAntiHero?: boolean;
}

export interface HeroSuggestion {
  hero: Hero;
  score: number;
  reasons: string[];
}

export interface LocationSuggestion {
  location: LocationItem;
  score: number;
  reasons: string[];
}
