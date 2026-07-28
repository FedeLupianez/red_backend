import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('CardCategories')
export class CardCategoriesEntity {
    @PrimaryGeneratedColumn({ name: 'id_category' })
    id_category: number;

    @Column({ type: 'varchar', length: 50 })
    name: string;
}
