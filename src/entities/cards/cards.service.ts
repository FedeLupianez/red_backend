import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Card, CardCreate } from './cards.dto';
import { FoldersService } from '../folders/folders.service';
import { CardsEntity } from './cards.entity';
import { FieldsEntity } from './fields.entitity';
import { FieldsValuesEntity } from './fieldsValues.entity';

@Injectable()
export class CardsService {
    constructor(
        @InjectRepository(CardsEntity) private readonly cardsRepo: Repository<CardsEntity>,
        @InjectRepository(FieldsEntity) private readonly fieldsRepo: Repository<FieldsEntity>,
        @InjectRepository(FieldsValuesEntity) private readonly fieldsValuesRepo: Repository<FieldsValuesEntity>,
        private readonly folderService: FoldersService
    ) { }


    async create(card_create: CardCreate): Promise<Card> {
        if (!this.folderService.exists(card_create.id_folder))
            throw new BadRequestException('Folder does not exists');
        const card = this.cardsRepo.create({ title: card_create.title, id_folder: card_create.id_folder, data: {} });
        if (!card)
            throw new InternalServerErrorException('Error creating card');

        return {
            id_card: card.id_card,
            title: card.title,
            data: {},
            id_folder: card.id_folder
        };
    }
}
