import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryColumn } from "typeorm";
import { FieldsEntity } from "./fields.entitity";
import { CardsEntity } from "./cards.entity";

@Entity('FieldsValues')
export class FieldsValuesEntity {
    @PrimaryColumn({ type: 'uuid', name: 'id_card' })
    id_card: string;

    @PrimaryColumn({ type: 'int', name: 'id_field' })
    id_field: number;

    @OneToOne(() => FieldsEntity)
    @JoinColumn({ name: 'id_field', referencedColumnName: 'id_field' })
    field: FieldsEntity;

    @ManyToOne(() => CardsEntity)
    @JoinColumn({ name: 'id_card', referencedColumnName: 'id_card' })
    card: CardsEntity;

    @Column({ type: 'varchar', length: 255 })
    value: string;
}
