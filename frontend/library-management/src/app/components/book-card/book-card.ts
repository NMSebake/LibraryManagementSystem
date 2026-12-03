import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book';
import { OutletContext, Router, RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe, NgOptimizedImage } from '@angular/common';
import { CartlistService } from '../../services/cartlist';

@Component({
  selector: 'app-book-card',
  imports: [NgOptimizedImage],
  templateUrl: './book-card.html',
  styleUrl: './book-card.css',
})
export class BookCard {
  // books: Book[] = [];
  @Input() book!: Book;
  @Output() bookbought = new EventEmitter<Book>();
  @Output() addedtocart = new EventEmitter<Book>();

  constructor(
    private router: Router,
    private cartlistService: CartlistService,
  ) {}

  successMessage = '';

  addToCartlist(book: Book): void {
    console.log('Book added to cart: ', this.book);
    this.cartlistService.addToCartList(book);

    this.successMessage = `"${book.title}" has been added to your cart!!`;

    setTimeout(() => {
      this.successMessage = '';
    }, 3000);
  }

  goToDetails(id: number): void {
    this.router.navigate(['/books', id]);
  }

  onBookBought(): void {
    this.bookbought.emit(this.book);
  }
}
