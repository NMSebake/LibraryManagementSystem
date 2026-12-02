import {
  Component,
  OnInit,
  ChangeDetectorRef,
  Input,
  inject,
  Output,
  EventEmitter,
} from '@angular/core';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book';
import { ActivatedRoute } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { BookForm } from '../book-form/book-form';

@Component({
  selector: 'app-book-detail',
  imports: [DatePipe, CurrencyPipe],
  templateUrl: './book-detail.html',
  styleUrl: './book-detail.css',
})
export class BookDetail implements OnInit {
  // book: Book | null = null;
  @Input() book!: Book;
  // book: Book[] = [];
  @Output() bookbought = new EventEmitter<Book>();

  constructor(
    private bookService: BookService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    console.log('BookDetail component initialized');
    this.route.paramMap.subscribe((params) => {
      const idStr = Number(params.get('id'));
      console.log('Route parameter received:', idStr);

      if (idStr) {
        this.loadBookById(idStr);
      } else {
        console.error('No book ID found in the route');
      }
    });
  }

  loadBookById(bookIdValue: number): void {
    // loadBookById(bookIdValue: string): void {
    const bookId = Number(bookIdValue);

    console.log('Loading book ID:', bookId);

    this.bookService.getBookbyId(bookId).subscribe({
      next: (book) => {
        console.log('Book received from backed:', book);

        this.book = book;

        console.log('Book assigned to component:', this.book);

        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log('Error loading book', err);
      },
    });
  }
  onBookBought(): void {
    console.log('Parent heard about buying:', this.book.title);
    this.bookbought.emit(this.book);
  }
}
