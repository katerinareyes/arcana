import { useState } from "react";
import Header from "../components/common/Header";
import ReadingForm from "../components/reading/ReadingForm";
import ReadingSpread from "../components/reading/ReadingSpread";

import type { ReadingCardData } from "../types/tarot";
import type { ReadingFormData } from "../types/reading";
import { drawReading } from "../services/readingsService";


function HomePage() {
    const [cards, setCards] = useState<ReadingCardData[] | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleReadingSubmit(readingFormData: ReadingFormData) {
        setIsLoading(true);
        setError(null);
        setCards(null);

        try {
            const readingCards = await drawReading(readingFormData);
            setCards(readingCards);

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

                {cards && (
                    <div className="mt-20">
                        <ReadingSpread cards={cards} />
                    </div>
                )}
            </section>
        </main>
    );
}

export default HomePage;