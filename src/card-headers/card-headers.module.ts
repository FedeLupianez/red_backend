import { Module } from '@nestjs/common';
import { CardHeadersService } from './card-headers.service';

@Module({
  providers: [CardHeadersService]
})
export class CardHeadersModule {}
