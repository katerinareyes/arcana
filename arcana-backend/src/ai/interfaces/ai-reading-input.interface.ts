import type { ReadingCard } from "../../readings/interfaces/reading-card.interface.js";

export interface AiReadingInput {
    cards: ReadingCard[];
    name: string;
    question?: string;
}