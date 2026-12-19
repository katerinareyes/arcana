
import type { ReadingCardData } from '../../types/tarot';
import TarotCard from '../tarot/TarotCard';

interface ReadingSpreadProps {
    cards: ReadingCardData[];
    isRevealed?: boolean;
}

function ReadingSpread({
    cards,
    isRevealed = true,
}: ReadingSpreadProps) {

    const positions = {
        past: 'Pasado',
        present: 'Presente',
        future: 'Futuro',
    };

    return (
        <section className="w-full max-w-3xl mx-auto">

            <h2 className="mb-8 text-center font-serif text-2xl text-[#d5b77e]">
                Tu lectura de tarot
            </h2>

            <div className="grid grid-cols-3 gap-4">

                {cards.map((readingCard) => (
                    <div key={readingCard.position}>

                        <p className="mb-3 text-center text-sm tracking-wider text-[#bba987]">
                            {positions[readingCard.position]}
                        </p>

                        <TarotCard
                            readingCard={readingCard}
                            isRevealed={isRevealed}
                        />

                    </div>
                ))}

            </div>
        </section>
    );
}

export default ReadingSpread;
