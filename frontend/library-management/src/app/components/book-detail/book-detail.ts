import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book';
import { ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { BookForm } from '../book-form/book-form';

@Component({
  selector: 'app-book-detail',
  imports: [DatePipe],
  templateUrl: './book-detail.html',
  styleUrl: './book-detail.css',
})
export class BookDetail implements OnInit {
  book: Book | null = null;
  // book: Book[] = [];
  constructor(
    private bookService: BookService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    console.log('BookDetail component initialized');

    // this.route.paramMap.subscribe((params) => {
    //   const idStr = params.get('id');
    //   this.cdr.detectChanges();
    //   if (idStr) {
    //     // This line converts idStr into a number
    //     const id = Number(idStr);

    //     if (Number.isInteger(id) && id > 0) {
    //       this.loadBookbyId(id);
    //     }
    //   }
    // });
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

  // loadBookbyId(id: number): void {
  //   this.bookService.getBookbyId(id).subscribe({
  //     // next: (data: Book) => {
  //     next: (data) => {
  //       this.book = data;
  //       console.log('Selected book:', this.book);
  //       this.cdr.detectChanges();
  //     },
  //     error: (err) => {
  //       console.error('Error fetching course by ID:', err);
  //       this.book = null;
  //     },
  //   });
  // }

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
}
