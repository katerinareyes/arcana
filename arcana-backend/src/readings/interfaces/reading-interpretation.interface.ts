
import { ReadingPosition } from './reading-card.interface.js';

export interface CardInterpretation {
  position: ReadingPosition;
  text: string;
}

export interface ReadingInterpretation {
  introduction: string;
  cardInterpretations: CardInterpretation[];
  synthesis: string;
  advice: string;
}
