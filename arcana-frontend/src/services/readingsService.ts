import type { ReadingCardData } from "../types/tarot";

const API_URL = import.meta.env.VITE_API_URL;

interface DrawReadingResponse {
    cards: ReadingCardData[];
}

export async function drawReading(): Promise<ReadingCardData[]> {
    const response = await fetch(`${API_URL}/readings/draw`, {method: 'POST'});

    if (!response.ok) {
        throw new Error(`Error al obtener la lectura: ${response.status}`);
    }

    const data: DrawReadingResponse = await response.json();

    return data.cards;
}