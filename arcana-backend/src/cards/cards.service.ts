import { Injectable } from '@nestjs/common';
import { NotFoundException } from '@nestjs/common';

import { TarotCard } from './interfaces/tarot-card.interface.js';
import tarotDeck from './data/tarot-deck.json'  with { type: 'json' };

@Injectable()
export class CardsService {
    private readonly cards = tarotDeck as TarotCard[];

    findAll(): TarotCard[] {
        return this.cards;
    }

    findOne(id: string): TarotCard {
        const card = this.cards.find((card) => card.id === id);

        if (!card) {
            throw new NotFoundException(
                `Tarot card with id "${id}" not found`,
            );
        }

        return card;
    }
}
