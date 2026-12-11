import { Injectable } from "@nestjs/common";
import { Book, books } from "./books.data.js";


@Injectable()
export class BooksService {
    private items: Book[] = [...books];

    findAll(category: string | undefined, page: number, limit: number) {
        const filtered = category
            ? this.items.filter((b) => b.category === category)
            : this.items;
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
}
