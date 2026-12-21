import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/common/Header";
import ReadingSpread from "../components/reading/ReadingSpread";
import TarotCard from "../components/tarot/TarotCard";

import type { ReadingResponseData } from "../types/reading";

function ReadingPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const reading = location.state?.reading as | ReadingResponseData | undefined;

    if (!reading) {
        return (
            <div>
                <Header />
                <main className="mx-auto max-w-4xl px-6 py-20 text-center">
                    <p>No hay ninguna lectura disponible.</p>
                    <button onClick={() => navigate('/')}>
                        Volver al inicio
                    </button>
                </main>
            </div>
        );
    }

    return (
        <div className="bg-[#211A1B] pb-12">
            <Header />
            <main className="mx-auto max-w-5xl px-6 py-10">
                <button
                    onClick={() => navigate('/')}
                    className="mb-6 text-sm text-[#bba987] hover:text-[#d5b77e]"
                >
                    Volver al inicio
                </button>

                <h1 className="mb-12 text-center font-serif text-4xl text-[#d5b77e]">
                    Tu lectura de tarot
                </h1>

                <ReadingSpread cards={reading.cards} />

                {reading.interpretation && (
                    <section className="mx-auto mt-20 max-w-5xl space-y-12">

                        <div className="snap-start mx-auto max-w-2xl space-y-4 text-center">
                            <h2 className="font-serif text-3xl text-[#d5b77e]">
                                El mensaje de las cartas
                            </h2>

                            <p className="leading-relaxed text-[#d6c7ad]">
                                {reading.interpretation.introduction}
                            </p>
                        </div>

                        <div className="space-y-12">
                            {reading.cards.map((readingCard, index) => {
                                const interpretation =
                                    reading.interpretation!.cardInterpretations.find(
                                        (item) => item.position === readingCard.position
                                    );

                                const positionLabels = {
                                    past: 'Pasado',
                                    present: 'Presente',
                                    future: 'Futuro',
                                };

                                return (
                                    <article
                                        key={readingCard.position}
                                        className="grid grid-cols-1 items-center gap-8 mb-8 border-t border-[#b99a65]/30 pt-10 md:grid-cols-[220px_1fr]"
                                    >
                                        <div className="mx-auto w-full max-w-[220px]">
                                            <TarotCard
                                                readingCard={readingCard}
                                                delay={index * 0.2}
                                            />
                                        </div>

                                        <div className="space-y-4">
                                            <p className="text-sm uppercase tracking-[0.25em] text-[#b99a65]">
                                                {positionLabels[readingCard.position]}
                                            </p>

                                            <h3 className="font-serif text-3xl text-[#d5b77e]">
                                                {readingCard.card.name}
                                            </h3>

                                            {interpretation && (
                                                <p className="text-base leading-relaxed text-[#d6c7ad]">
                                                    {interpretation.text}
                                                </p>
                                            )}
                                        </div>
                                    </article>
                                );
                            })}
                        </div>

                        <div className="mx-auto max-w-5xl space-y-4 border-t border-[#b99a65]/30 pt-10">
                            <h2 className="font-serif text-2xl text-[#d5b77e]">
                                La conexión entre las cartas
                            </h2>

                            <p className="leading-relaxed text-[#d6c7ad]">
                                {reading.interpretation.synthesis}
                            </p>
                        </div>

                        <div className="mx-auto max-w-5xl space-y-4 border-t border-[#b99a65]/30 pt-10">
                            <h2 className="font-serif text-2xl text-[#d5b77e]">
                                Consejo final
                            </h2>

                            <p className="leading-relaxed text-[#d6c7ad]">
                                {reading.interpretation.advice}
                            </p>
                        </div>

                    </section>
                )}

            </main>
        </div>
    );
}

export default ReadingPage;