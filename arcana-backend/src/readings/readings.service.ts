import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CardsService } from '../cards/cards.service.js';
import { ReadingCard, ReadingPosition, CardOrientation } from './interfaces/reading-card.interface.js';

@Injectable()
export class ReadingsService {
    constructor(private readonly cardsService: CardsService) { }

    drawCards(): ReadingCard[] {
        const cards = this.cardsService.findAll();

        if (cards.length < 3) {
            throw new InternalServerErrorException(
                'The tarot deck must contain at least 3 cards.',
            );
        }

        const shuffledCards = [...cards];
        // Algoritmo Fisher-Yates para hacer el shuffle
        for (let i = shuffledCards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [shuffledCards[i], shuffledCards[j]] = [
                shuffledCards[j],
                shuffledCards[i],
            ];
        }

        const positions: ReadingPosition[] = ['past', 'present', 'future'];

        const readingCards: ReadingCard[] = [];

        for (let i = 0; i < 3; i++) {
            const orientation: CardOrientation =
                Math.random() < 0.5 ? 'upright' : 'reversed';

            readingCards.push({
                position: positions[i],
                orientation,
                card: shuffledCards[i],
            });
        }

        return readingCards;
    }
}
