import { IsNotEmpty } from "class-validator";

export interface Card {
    id_card: string;
    title: string;
    id_folder: string;
    data: Record<string, any>;
}

export class CardCreate {
    @IsNotEmpty()
    title: string;

    @IsNotEmpty()
    id_folder: string;
}
