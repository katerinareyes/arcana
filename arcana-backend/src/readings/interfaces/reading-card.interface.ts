import { TarotCard } from '../../cards/interfaces/tarot-card.interface.js';

export type ReadingPosition = 'past' | 'present' | 'future';

export type CardOrientation = 'upright' | 'reversed';

export interface ReadingCard {
  position: ReadingPosition;
  orientation: CardOrientation;
  card: TarotCard;
}