import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book';
import { OutletContext, Router, RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe, NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-book-card',
  imports: [DatePipe, CurrencyPipe, NgOptimizedImage],
  templateUrl: './book-card.html',
  styleUrl: './book-card.css',
})
export class BookCard {
  // books: Book[] = [];
  @Input() book!: Book;
  @Output() bookbought = new EventEmitter<Book>();

  constructor(private router: Router) {}

  goToDetails(id: number): void {
    this.router.navigate(['/books', id]);
  }

  onBookBought(): void {
    this.bookbought.emit(this.book);
  }
}
