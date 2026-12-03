import { Component, Input, signal, ViewChild } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkWithHref, RouterLinkActive } from '@angular/router';
import { MemberForm } from './components/member-form/member-form';
import { BookList } from './components/book-list/book-list';
import { BookDetail } from './components/book-detail/book-detail';
import { Cart } from './components/cart/cart';
import { Book } from './models/book.model';
import { BookCard } from './components/book-card/book-card';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLinkWithHref, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('library-management');
  @Input() book!: Book;
}
