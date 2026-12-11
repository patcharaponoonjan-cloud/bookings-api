import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { BooksService } from './books.service.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
 
const MAX_LIMIT = 50;
 
@Controller({ path: 'books', version: '1' })
export class BooksController {
  constructor(private readonly booksService: BooksService) {}
 
  @Get()
  findAll(
    @Query('category') category?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }
    return this.booksService.findAll(category, pageNumber, limitNumber);
  }
 
  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    const booksServiceWithSearch = this.booksService as BooksService & {
      search: (query: string) => unknown;
    };
    return { data: booksServiceWithSearch.search(q) };
  }
 
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    const booksServiceWithFindOne = this.booksService as BooksService & {
      findOne: (bookId: number) => unknown;
    };
    return booksServiceWithFindOne.findOne(id);
  }
 
  @Post()
  create(@Body() dto: CreateBookDto) {
    const booksServiceWithCreate = this.booksService as BooksService & {
      create: (book: CreateBookDto) => unknown;
    };
    return booksServiceWithCreate.create(dto);
  }
 
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookDto) {
    const booksServiceWithUpdate = this.booksService as BooksService & {
      update: (bookId: number, dto: UpdateBookDto) => unknown;
    };
    return booksServiceWithUpdate.update(id, dto);
  }
 
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    const booksServiceWithRemove = this.booksService as BooksService & {
      remove: (bookId: number) => unknown;
    };
    booksServiceWithRemove.remove(id);
  }
}
