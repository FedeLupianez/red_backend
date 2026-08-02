import { FoldersEntity } from "src/entities/folders/folders.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('Cards')
export class CardsEntity {
    @PrimaryGeneratedColumn('uuid', { name: 'id_card' })
    id_card: string;

    @Column({ type: 'varchar', length: 50, nullable: false })
    title: string;

    @Column({ type: 'uuid', nullable: false, name: 'id_folder' })
    id_folder: string;

    @ManyToOne(() => FoldersEntity, { nullable: false })
    @JoinColumn({ name: 'id_folder', referencedColumnName: 'id_folder' })
    folder: FoldersEntity;

    @CreateDateColumn({ name: 'created_at' })
    created_at: Date;
}
