import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/common/Header";
import ReadingForm from "../components/reading/ReadingForm";
import type { ReadingFormData } from "../types/reading";
import { drawReading } from "../services/readingsService";


function HomePage() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleReadingSubmit(data: ReadingFormData) {
        setIsLoading(true);
        setError(null);

        try {
            const result = await drawReading(data);
            navigate('/reading', { state: { reading: result } });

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

            </section>
        </main>
    );
}

export default HomePage;