import { Module } from '@nestjs/common';
import { CardCategoriesService } from './card-categories.service';

@Module({
    providers: [CardCategoriesService]
})
export class CardCategoriesModule { }
