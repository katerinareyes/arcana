import { Controller, Post } from '@nestjs/common';
import { ReadingsService } from './readings.service.js';

@Controller('readings')
export class ReadingsController {
    constructor(private readonly readingService: ReadingsService) { }

    @Post('draw')
    drawCards() {
        return {
            cards: this.readingService.drawCards(),
        };
    }
}
