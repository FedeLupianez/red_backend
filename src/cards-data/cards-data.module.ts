import { Module } from '@nestjs/common';
import { CardsDataService } from './cards-data.service';

@Module({
  providers: [CardsDataService]
})
export class CardsDataModule {}
