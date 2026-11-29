import { UUID } from "crypto";

export class CreateBookDto {
  title: string;
  author: string;
  year: number;
  available?: boolean;
}