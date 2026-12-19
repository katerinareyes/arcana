export type ReadingPosition = 'past' | 'present' | 'future'
export type CardOrientation = 'upright' | 'reversed'

export interface TarotCardData {
    id: string;
    name: string;
}

export interface ReadingCardData {
    position: ReadingPosition;
    orientation: CardOrientation;
    card: TarotCardData;
}