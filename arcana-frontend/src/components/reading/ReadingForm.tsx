import { useState } from "react";
import type { SubmitEvent } from "react";
import type { ReadingFormData } from "../../types/reading";

interface ReadingFormProps {
    onSubmit: (data: ReadingFormData) => void | Promise<void>;
    isLoading?: boolean;
}

function ReadingForm({
    onSubmit,
    isLoading = false,
}: ReadingFormProps) {

    const [name, setName] = useState('');
    const [birth, setBirth] = useState('');
    const [question, setQuestion] = useState('');

    function handleSubmit(event: SubmitEvent) {
        event.preventDefault();

        const formData: ReadingFormData = {
            name,
            birth,
            question,
        };

        onSubmit(formData);
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-md mx-auto text-left space-y-6"
        >
            <div>
                <label>
                    ¿Cómo te llamas?
                </label>

                <input
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Tu nombre"
                    className="w-full bg-[#241c17] border border-[#8c7048]/50 rounded-md px-4 py-3 outline-none focus:border-[#c5a46b]"
                />
            </div>

            <div>
                <label>
                    Fecha de nacimiento
                </label>

                <input
                    type="date"
                    required
                    max={new Date().toISOString().split('T')[0]}
                    value={birth}
                    onChange={(event) => setBirth(event.target.value)}
                    className="w-full bg-[#241c17] border border-[#8c7048]/50 rounded-md px-4 py-3 outline-none focus:border-[#c5a46b]"
                />
            </div>

            <div>
                <label>
                    ¿Hay algo que quieras preguntar?
                    <span className="text-[#a99475]"> (Opcional)</span>
                </label>

                <textarea
                    value={question}
                    maxLength={200}
                    onChange={(event) => setQuestion(event.target.value)}
                    placeholder="Escribe tu pregunta o intención..."
                    rows={3}
                    className="w-full bg-[#241c17] border border-[#8c7048]/50 rounded-md px-4 py-3 outline-none focus:border-[#c5a46b] resize-none"
                />
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#9b7745] hover:bg-[#b08c57] text-[#17120f] font-semibold tracking-wider py-4 rounded-md transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
                {isLoading ? 'CONSULTANDO LAS CARTAS...' : 'COMENZAR MI LECTURA'}
            </button>
        </form>
    )
}

export default ReadingForm;