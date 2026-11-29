import { UUID } from "crypto";

export class Book {
    id: UUID;
    title: string;
    author: string;
    year: number;
    available: boolean = true;
}
