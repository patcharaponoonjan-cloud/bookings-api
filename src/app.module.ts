import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { BooksController } from './books/books.controller.js';
import { BooksService } from './books/books.service.js';
import { BooksService as LegacyBooksService } from './books/BooksService.js'; // 1. Import ตัวที่ AppController เรียกใช้เข้ามาด้วย
import { EquipmentsModule } from './equipments/equipments.module.js';
import { MenusModule } from './menus/menus.module.js';
import { BookingsModule } from './bookings/bookings.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'books-api',
    }),
    EquipmentsModule,
    MenusModule,
    BookingsModule,
  ],
  controllers: [AppController, BooksController],
  providers: [AppService, BooksService, LegacyBooksService], // 2. ใส่ทั้งคู่ลงใน providers
})
export class AppModule {}