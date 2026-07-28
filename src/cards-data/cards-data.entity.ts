import { CardHeadersEntity } from "src/card-headers/card-headers.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";

@Entity('CardsData')
export class CardsDataEntity {
    @PrimaryColumn('uuid', { nullable: false })
    id_card: string;

    @ManyToOne(() => CardHeadersEntity, { nullable: false })
    @JoinColumn({ name: 'id_card', referencedColumnName: 'id_card' })
    cardHeader: CardHeadersEntity;

    @Column({ type: 'json', nullable: false, default: '' })
    json_txt: Record<string, any>;
}
