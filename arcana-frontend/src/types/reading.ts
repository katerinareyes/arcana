import type { ReadingPosition, ReadingCardData } from './tarot.js';

export interface ReadingFormData {
    name: string;
    question: string;
}

export interface CardInterpretationData {
    position: ReadingPosition;
    text: string;
}

export interface ReadingInterpretationData {
    introduction: string;
    cardInterpretations: CardInterpretationData[];
    synthesis: string;
    advice: string;
}

export interface ReadingResponseData {
    cards: ReadingCardData[];
    interpretation: ReadingInterpretationData | null;
}