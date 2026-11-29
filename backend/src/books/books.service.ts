import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
import { randomUUID } from 'crypto';
import { Book } from './entities/book.entity.js';

@Injectable()
export class BooksService {
  private books: Book[] = [];

  create(dto: CreateBookDto): Book {
    const exists = this.books.some(
      (b) =>
        b.title.trim().toLowerCase() === dto.title.trim().toLowerCase() &&
        b.author.trim().toLowerCase() === dto.author.trim().toLowerCase(),
    );
    if (exists) {
      throw new ConflictException(
        `Buku "${dto.title}" oleh ${dto.author} sudah ada`,
      );
    }
    const book: Book = {
      id: randomUUID(),
      title: dto.title,
      author: dto.author,
      year: dto.year,
      available: dto.available ?? true
    };
    this.books.push(book);
    return book;
  }

  findAll() {
    return this.books;
  }

  findOne(id: string): Book {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException(`Buku ${id} tidak ditemukan`);
    }
    return book;
  }

  update(id: string, dto: UpdateBookDto): Book {
    const book = this.findOne(id);
    if (dto.title !== undefined) book.title = dto.title;
    if (dto.author !== undefined) book.author = dto.author;
    if (dto.year !== undefined) book.year = dto.year;
    if (dto.available !== undefined) book.available = dto.available;
    return book;
  }

  remove(id: string): void {
    const book = this.findOne(id);
    this.books = this.books.filter((b) => b.id !== book.id);
  }
}
