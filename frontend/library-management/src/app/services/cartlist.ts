import { Injectable } from '@angular/core';
import { Book } from '../models/book.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartlistService {
  private cartlist: Book[] = [];

  private cartlistSubject = new BehaviorSubject<Book[]>([]);

  cartlist$ = this.cartlistSubject.asObservable();

  addToCartList(book: Book): void {
    const alreadyExists = this.cartlist.some((item) => item.id === book.id);

    if (!alreadyExists) {
      this.cartlist.push(book);
      this.cartlistSubject.next([...this.cartlist]);
    }
  }

  getCartList(): Book[] {
    return this.cartlist;
  }
}
