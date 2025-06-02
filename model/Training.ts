import {Session} from "@/model/Session";

export interface Training {
    id: string;
    name: string;
    description: string;
    sessions: Session[];
}