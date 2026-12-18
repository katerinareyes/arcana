export interface TarotCard {
  id: string;
  name: string;

  arcana: 'major' | 'minor';

  suit?: 'wands' | 'cups' | 'swords' | 'pentacles';

  number: number | string;

  keywords: string[];

  upright: string;

  reversed: string;
}
