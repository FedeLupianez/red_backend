import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { CardsEntity } from "./cards.entity";


export enum FieldType {
    STRING,
    DATE,
    NUMBER,
    HOUR
}

@Entity('Fields')
export class FieldsEntity {
    @PrimaryGeneratedColumn({ name: 'id_field' })
    id_field: number;

    @Column({ type: 'uuid', name: 'id_card' })
    id_card: string;

    @ManyToOne(() => CardsEntity)
    @JoinColumn({ name: 'id_card', referencedColumnName: 'id_card' })
    card: CardsEntity;

    @Column({ type: 'varchar', length: 50, name: 'name' })
    name: string;

    @Column({ type: 'enum', enum: FieldType, default: FieldType.STRING, name: 'type' })
    type: string;

    @Column({ type: 'boolean', name: 'required', default: false })
    required: boolean;

    @Column({ type: 'json', name: 'options' })
    options: Record<string, any>;
}
