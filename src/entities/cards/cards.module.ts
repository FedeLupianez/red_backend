import { Module } from '@nestjs/common';
import { CardsService } from './cards.service';
import { FieldsEntity } from './fields.entitity';
import { FieldsValuesEntity } from './fieldsValues.entity';

@Module({
    imports: [FieldsEntity, FieldsValuesEntity],
    providers: [CardsService]
})
export class CardsModule { }
