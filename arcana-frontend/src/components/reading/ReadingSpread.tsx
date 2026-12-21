
import type { ReadingCardData } from '../../types/tarot';
import TarotCard from '../tarot/TarotCard';

interface ReadingSpreadProps {
    cards: ReadingCardData[];
}

function ReadingSpread({ cards }: ReadingSpreadProps) {
    const positions = {
        past: 'Pasado',
        present: 'Presente',
        future: 'Futuro',
    };

    return (
        <section className="w-full max-w-9/10 mx-auto pb-8">
        
            <div className="grid grid-cols-3 gap-7">
                {cards.map((readingCard, index) => (
                    <div key={readingCard.position}>
                        <p className="mb-3 text-center text-sm tracking-wider text-[#bba987]">
                            {positions[readingCard.position]}
                        </p>

                        <TarotCard
                            readingCard={readingCard}
                            isRevealed={true}
                            delay={index * 1.5}
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}

export default ReadingSpread;
