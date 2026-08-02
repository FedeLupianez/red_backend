import { IsBoolean, IsEmail, IsNotEmpty, IsString } from "class-validator";
import { UserRole } from "src/entities/users/users.entity";

export interface User {
    id_user: string;
    email: string;
    password: string;
    role: UserRole;
}

export class UserGetDTO {
    @IsEmail()
    email?: string;

    id_user?: string;
}

export interface UserFilter {
    id_user: string;
    email: string;
    name?: string;
    lastname?: string;
    emp_id?: string;
    id_company?: string;
}

export class UserCreateDTO {
    @IsEmail()
    email: string;
    @IsNotEmpty()
    @IsString()
    password: string;
    @IsBoolean()
    is_admin: boolean;
    @IsString()
    name?: string;
    @IsString()
    lastname?: string;
    emp_id?: string;
    @IsString()
    company?: string;
}

