import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenAI } from '@google/genai';

import type { AiReadingInput } from './interfaces/ai-reading-input.interface.js';
import type { ReadingInterpretation } from '../readings/interfaces/reading-interpretation.interface.js';

@Injectable()
export class AiService {
    private readonly ai: GoogleGenAI;
    private readonly model: string;

    constructor(private readonly configService: ConfigService) {
        const apiKey = this.configService.getOrThrow<string>('GEMINI_API_KEY');

        this.model = this.configService.getOrThrow<string>('AI_MODEL');

        this.ai = new GoogleGenAI({ apiKey });
    }

    async interpretReading(input: AiReadingInput): Promise<ReadingInterpretation> {
        const cardsDescription = input.cards.map((readingCard) => {
            const { card, position, orientation } = readingCard;

            const meaning = card[orientation];

            return {
                position,
                name: card.name,
                orientation,
                meaning,
            };
        });

        const prompt = ` Realiza una interpretación de tarot utilizando exclusivamente
      las cartas proporcionadas.
      Nombre del usuario:
      ${input.name}

      Pregunta del usuario:
      ${input.question || 'El usuario no realizó una pregunta específica.'}

      Cartas seleccionadas:
      ${JSON.stringify(cardsDescription, null, 2)}

      Consideraciones:
      - Interpreta las cartas en el contexto de sus posiciones.
      - Utiliza los significados proporcionados como referencia.
      - No inventes ni cambies las cartas.
      - Relaciona las tres cartas para construir una interpretación coherente.
      - Escribe en español, con un tono cálido, reflexivo y cercano.
      - No presentes la interpretación como una predicción infalible.
      - Evita afirmaciones deterministas sobre el futuro.
      - No entregues consejos médicos, financieros ni legales.
    `;

        try {
            const response = await this.ai.interactions.create({
                model: this.model,
                system_instruction:
                    'Eres un intérprete de tarot que ofrece lecturas recreativas y reflexivas. Responde siempre en español.',
                input: prompt,
                store: false,
                response_format: {
                    type: 'text',
                    mime_type: 'application/json',
                    schema: {
                        type: 'object',
                        properties: {
                            introduction: { type: 'string' },
                            cardInterpretations: {
                                type: 'array',
                                items: {
                                    type: 'object',
                                    properties: {
                                        position: {
                                            type: 'string',
                                            enum: ['past', 'present', 'future'],
                                        },
                                        text: { type: 'string' },
                                    },
                                    required: ['position', 'text'],
                                },
                            },
                            synthesis: { type: 'string' },
                            advice: { type: 'string' },
                        },
                        required: [
                            'introduction',
                            'cardInterpretations',
                            'synthesis',
                            'advice',
                        ],
                    },
                },
            });

            if (!response.output_text) {
                throw new Error('Gemini no devolvió una interpretación.');
            }

            return JSON.parse(response.output_text) as ReadingInterpretation;
        } catch (error) {
            console.error('Error al generar interpretación:', error);

            throw new InternalServerErrorException(
                'No fue posible generar la interpretación de tarot.',
            );
        }
    }
}
