import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { BooksService } from './books/BooksService.js';

const MAX_LIMIT = 50;

@Controller()
export class AppController {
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
}
