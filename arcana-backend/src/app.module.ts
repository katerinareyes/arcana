import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { CardsModule } from './cards/cards.module.js';
import { ReadingsModule } from './readings/readings.module.js';

@Module({
  imports: [ ConfigModule.forRoot({
      isGlobal: true,
    }), CardsModule, ReadingsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
