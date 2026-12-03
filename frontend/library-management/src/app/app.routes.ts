import { Routes } from '@angular/router';
import { MemberForm } from './components/member-form/member-form';
import { BookDetail } from './components/book-detail/book-detail';
import { BookList } from './components/book-list/book-list';
import { AboutUs } from './about-us/about-us';
import { Cart } from './components/cart/cart';

export const routes: Routes = [
  { path: '', redirectTo: 'books', pathMatch: 'full' },
  { path: 'books', component: BookList },
  { path: 'member-form', component: MemberForm },
  { path: 'books/:id', component: BookDetail },
  { path: 'about-us', component: AboutUs },
  { path: 'cart', component: Cart },
];
