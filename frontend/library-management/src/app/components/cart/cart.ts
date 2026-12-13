import { Component, OnInit } from '@angular/core';
import { Book } from '../../models/book.model';
import { CartlistService } from '../../services/cartlist';
import { CurrencyPipe } from '@angular/common';
@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  cartlist: Book[] = [];

  constructor(private cartlistService: CartlistService) {}

  ngOnInit(): void {
    this.cartlistService.cartlist$.subscribe((books) => {
      this.cartlist = books;
      this.calculateCartlistTotal();
    });
  }

  totalCartlistValue: number = 0;

  calculateCartlistTotal(): void {
    this.totalCartlistValue = this.cartlist.reduce((total, book) => total + book.price, 0);
  }
}
