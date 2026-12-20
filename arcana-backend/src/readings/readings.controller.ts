import { Controller, Post, Body } from '@nestjs/common';
import { ReadingsService } from './readings.service.js';
import { DrawReadingDto } from './dto/draw-reading.dto.js';
import type { ReadingResponse } from './interfaces/reading-response.interface.js';

@Controller('readings')
export class ReadingsController {
    constructor(private readonly readingService: ReadingsService) { }

    @Post('draw')
    drawCards(@Body() drawReadingDto: DrawReadingDto): ReadingResponse {
        const cards = this.readingService.drawCards();
        return {
            cards,
            interpretation: null,
        };
    }
}
