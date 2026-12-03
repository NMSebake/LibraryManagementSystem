import { Component, Input, input, OnInit } from '@angular/core';
import { Book } from '../../models/book.model';
import { CommonModule } from '@angular/common';
import { BookService } from '../../services/book';
import { Observable } from 'rxjs';
import { ChangeDetectorRef } from '@angular/core';
import { BookCard } from '../book-card/book-card';

@Component({
  selector: 'app-book-list',
  imports: [CommonModule, BookCard],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})

// export class BookList implements OnInit {
export class BookList implements OnInit {
  title: string = 'Available Books';
  @Input() refreshCartList!: () => void;
  books: Book[] = [];
  errorMessage = '';
  isLoading = false;

  constructor(
    private bookService: BookService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.bookService.getBooks().subscribe({
      next: (data: Book[]) => {
        this.books = data;
        this.isLoading = false;

        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading books:', err);

        this.errorMessage =
          'Unable to load books. \nPlease try again or start the server in the backend folder using node server.js';

        this.isLoading = false;

        this.cdr.detectChanges();
      },
    });
  }

  onBookBought(book: Book): void {
    console.log('Parent heard about buying:', book.title);
  }
}
