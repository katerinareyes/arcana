import type { ReadingFormData, ReadingResponseData } from "../types/reading";

const API_URL = import.meta.env.VITE_API_URL;

export async function drawReading(readingFormData: ReadingFormData): Promise<ReadingResponseData> {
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

    const data: ReadingResponseData = await response.json();

    return data;
}