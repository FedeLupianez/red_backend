import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity('Templates')
export class TemplatesEntity {
    @PrimaryGeneratedColumn('uuid', { name: 'id_template' })
    id_template: string;

    @Column({ type: 'json', name: 'json_txt' })
    json_txt: string;

}
