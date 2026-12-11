import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { BooksService } from './books/BooksService.js';
import { BooksController } from './books/books.controller.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'books-api',
    }),
  ],
  controllers: [AppController, BooksController], // 2. เพิ่ม BooksController ตรงนี้
  providers: [AppService, BooksService],
})
export class AppModule {}