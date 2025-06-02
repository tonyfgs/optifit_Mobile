import {Exercice} from "@/model/Exercice";
import {CategoryEnum} from "@/model/enums/Category.enum";

export interface Session {
    id: string;
    name: string;
    description: string;
    category: CategoryEnum;
    exercises: Exercice[];
}