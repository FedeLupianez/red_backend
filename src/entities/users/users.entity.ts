import { hash } from "argon2";
import { BeforeInsert, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

export enum UserRole {
    ADMIN = 'ADMIN',
    USER = 'USER',
};

@Entity('UsersNasked')
export class UsersEntity {
    @PrimaryGeneratedColumn('uuid', { name: 'id_user' })
    id_user: string;

    @Column({ type: 'varchar', length: 50, name: 'emp_id', nullable: true })
    emp_id: string;

    @Column({ type: 'varchar', length: 50, name: 'name', nullable: false })
    name: string;

    @Column({ type: 'varchar', length: 50, name: 'last_name', nullable: false })
    last_name: string;

    @Column({ type: 'varchar', length: 50, name: 'email', nullable: false })
    email: string;

    @Column({ type: 'varchar', length: 255, name: 'password' })
    password: string;

    @Column({ type: 'boolean', default: true })
    active: boolean;

    @Column({ type: 'enum', enum: UserRole, default: UserRole.USER })
    role: UserRole;

    @BeforeInsert()
    async hashPassword() {
        this.password = await hash(this.password);
    }
}
