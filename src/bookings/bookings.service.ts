import { Injectable, NotFoundException } from '@nestjs/common';
import { Booking, bookings } from './bookings.data.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = [...bookings];
  private nextId = 11;

  findAll(
    room: string | undefined,
    date: string | undefined,
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter((item) => {
      const matchRoom = room ? item.room === room : true;
      const matchDate = date ? item.date === date : true;
      return matchRoom && matchDate;
    });

    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  search(keyword: string): Booking[] {
    const k = keyword.toLowerCase();
    return this.items.filter((item) => item.bookedBy.toLowerCase().includes(k));
  }

  findOne(id: number): Booking {
    const item = this.items.find((b) => b.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบข้อมูลการจองรหัส ${id}`);
    }
    return item;
  }

  create(input: Omit<Booking, 'id'>): Booking {
    const item: Booking = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }

  update(id: number, changes: Partial<Omit<Booking, 'id'>>): Booking {
    const item = this.findOne(id);
    Object.assign(item, changes);
    return item;
  }

  remove(id: number): void {
    const index = this.items.findIndex((b) => b.id === id);
    if (index === -1) {
      throw new NotFoundException(`ไม่พบข้อมูลการจองรหัส ${id}`);
    }
    this.items.splice(index, 1);
  }
}