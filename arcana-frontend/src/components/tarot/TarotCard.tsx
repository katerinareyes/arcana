import type { ReadingCardData } from "../../types/tarot";
import CardBack from "./CardBack";

interface TarotCardProps {
    readingCard: ReadingCardData;
    isRevealed?: boolean;
}

function TarotCard({
    readingCard,
    isRevealed = true,
}: TarotCardProps) {

    const { card, orientation } = readingCard;

    if (!isRevealed) {
        return <CardBack />
    }

    return (
        <div className="w-full">

            {/* Imagen de la carta */}
            <div className="overflow-hidden rounded-xl border-2 border-[#b99a65] shadow-lg">

                <img
                    src={`/public/${card.id}.svg`}
                    alt={card.name}
                    className={`block aspect-[3/5] h-full object-cover ${orientation === 'reversed' ? 'rotate-180' : ''
                        }`}
                />

            </div>

            {/* Nombre de la carta */}
            <h3 className="mt-3 text-center font-serif text-[#d5b77e]">
                {card.name}
            </h3>

            {/* Orientación */}
            <p className="mt-1 text-center text-xs text-[#bba987]">
                {orientation === 'upright' ? 'Derecha' : 'Invertida'}
            </p>

        </div>
    );
}

export default TarotCard;

