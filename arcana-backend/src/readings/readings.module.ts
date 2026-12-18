import { Module } from '@nestjs/common';
import { ReadingsController } from './readings.controller.js';
import { ReadingsService } from './readings.service.js';
import { CardsModule } from '../cards/cards.module.js';

@Module({
  imports: [CardsModule],
  controllers: [ReadingsController],
  providers: [ReadingsService]
})
export class ReadingsModule {}
