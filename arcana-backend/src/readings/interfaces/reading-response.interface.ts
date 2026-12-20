import { ReadingCard } from './reading-card.interface.js';
import { ReadingInterpretation } from './reading-interpretation.interface.js';

export interface ReadingResponse {
    cards: ReadingCard[];
    interpretation: ReadingInterpretation | null;
}