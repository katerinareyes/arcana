import type { ReadingCardData } from "../types/tarot";
import type { ReadingFormData } from "../types/reading";

const API_URL = import.meta.env.VITE_API_URL;

interface DrawReadingResponse {
    cards: ReadingCardData[];
}

export async function drawReading(readingFormData: ReadingFormData): Promise<ReadingCardData[]> {
    const response = await fetch(`${API_URL}/readings/draw`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(readingFormData)
        },
    );

    if (!response.ok) {
        throw new Error(`Error al obtener la lectura: ${response.status}`);
    }

    const data: DrawReadingResponse = await response.json();

    return data.cards;
}