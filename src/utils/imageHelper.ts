import wikiImages from '../data/wikiImages.json';

const imageMap = wikiImages as Record<string, string>;

export function getCharacterImage(id: string): string | null {
  return imageMap[id] ?? null;
}
