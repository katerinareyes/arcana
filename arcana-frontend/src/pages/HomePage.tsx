import { useState } from "react";
import Header from "../components/common/Header";
import ReadingForm from "../components/reading/ReadingForm";
import ReadingSpread from "../components/reading/ReadingSpread";

import type { ReadingResponseData } from "../types/reading";
import type { ReadingFormData } from "../types/reading";
import { drawReading } from "../services/readingsService";


function HomePage() {
    const [reading, setReading] = useState<ReadingResponseData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleReadingSubmit(data: ReadingFormData) {
        setIsLoading(true);
        setError(null);
        setReading(null);

        try {
            const result = await drawReading(data);
            setReading(result);

        } catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError('Ocurrió un error al realizar la lectura.');
            }

        } finally {
            setIsLoading(false);
        }
    }

    return (
        <main className="min-h-screen bg-[#211A1B] text-[#e8dcc5]">

            <Header />

            <section className="max-w-3xl mx-auto px-6 py-20 text-center">
                <p className="text-sm tracking-[0.3em] text-[#b99a65] mb-6">
                    DESCUBRE LO QUE LAS CARTAS REVELAN
                </p>

                <h2 className="text-5xl md:text-7xl font-serif mb-8">
                    El destino está
                    <br />
                    escrito en las cartas
                </h2>

                <p className="text-[#bba987] leading-relaxed max-w-xl mx-auto mb-12">
                    Conecta con tu intuición y descubre una nueva
                    perspectiva sobre tu pasado, presente y futuro
                    a través de una lectura de tarot.
                </p>

                <ReadingForm
                    onSubmit={handleReadingSubmit}
                    isLoading={isLoading}
                />

                {error && (
                    <p className="mt-6 text-red-400">
                        {error}
                    </p>
                )}

                {reading && (
                    <div className="mt-20 space-y-12">
                        <ReadingSpread cards={reading.cards} />

                        {reading.interpretation && (
                            <section className="max-w-2xl mx-auto text-left space-y-8">
                                <div>
                                    <h2 className="font-serif text-2xl text-[#d5b77e] mb-4">
                                        El mensaje de las cartas
                                    </h2>

                                    <p className="text-[#bba987] leading-relaxed">
                                        {reading.interpretation.introduction}
                                    </p>
                                </div>

                                <div className="space-y-6">
                                    {reading.interpretation.cardInterpretations.map((item) => (
                                        <article key={item.position}>
                                            <h3 className="font-serif text-xl text-[#d5b77e] mb-2">
                                                {item.position === 'past'
                                                    ? 'Pasado'
                                                    : item.position === 'present'
                                                        ? 'Presente'
                                                        : 'Futuro'}
                                            </h3>

                                            <p className="text-[#bba987] leading-relaxed">
                                                {item.text}
                                            </p>
                                        </article>
                                    ))}
                                </div>

                                <div>
                                    <h3 className="font-serif text-xl text-[#d5b77e] mb-3">
                                        La conexión entre las cartas
                                    </h3>

                                    <p className="text-[#bba987] leading-relaxed">
                                        {reading.interpretation.synthesis}
                                    </p>
                                </div>

                                <div className="border-t border-[#8c7048]/40 pt-6">
                                    <h3 className="font-serif text-xl text-[#d5b77e] mb-3">
                                        Consejo final
                                    </h3>

                                    <p className="text-[#bba987] leading-relaxed">
                                        {reading.interpretation.advice}
                                    </p>
                                </div>
                            </section>
                        )}
                    </div>
                )}
            </section>
        </main>
    );
}

export default HomePage;