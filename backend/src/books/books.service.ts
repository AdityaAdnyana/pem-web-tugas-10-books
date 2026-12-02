import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
import { randomUUID } from 'crypto';
import { Book } from './entities/book.entity.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '@prisma/client';

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateBookDto) {
    const exists = this.prisma.book.findFirst({
      where: {
        title: {
          equals: dto.title.trim().toLowerCase(),
        },
        author: {
          equals: dto.author.trim().toLowerCase(),
        },
      },
    });
    if (await exists) {
      throw new ConflictException(
        `Buku "${dto.title}" oleh ${dto.author} sudah ada`,
      );
    }
    return this.prisma.book.create({
      data: {
        title: dto.title.trim(),
        author: dto.author.trim(),
        year: dto.year,
        available: dto.available ?? true,
      },
    });
  }

  findAll() {
    return this.prisma.book.findMany();
  }

  async findOne(id: string) {
    const book = await this.prisma.book.findUnique({ where: { id } });
    if (!book) {
      throw new NotFoundException(`Buku ${id} tidak ditemukan`);
    }
    return book;
  }

  async update(id: string, dto: UpdateBookDto) {
    try {
      return await this.prisma.book.update({
        where: { id },
        data: dto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Buku ${id} tidak ditemukan`);
      }
      throw error;
    }
  }
  async remove(id: string) {
    try {
      await this.prisma.book.delete({ where: { id } });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Buku ${id} tidak ditemukan`);
      }
      throw error;
    }
  }
}
