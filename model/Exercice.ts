import {TargetEnum} from "@/model/enums/Target.enum";

export interface Exercice {
    id: string;
    name: string;
    description: string;
    target: TargetEnum;
    image: string;
    video: string;
    duration: number;
    nbSeries: number;
    restTime: number;
    nbRepetitions: number;
    weight: number;
    passed: boolean;
}