import { Module } from '@nestjs/common';
import { ReadingsController } from './readings.controller.js';
import { ReadingsService } from './readings.service.js';
import { CardsModule } from '../cards/cards.module.js';
import { AiModule } from '../ai/ai.module.js';

@Module({
  imports: [CardsModule, AiModule],
  controllers: [ReadingsController],
  providers: [ReadingsService]
})
export class ReadingsModule {}
