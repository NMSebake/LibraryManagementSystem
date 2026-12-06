import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Form, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookService } from '../../services/book';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-member-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './member-form.html',
  styleUrl: './member-form.css',
})
export class MemberForm implements OnInit {
  memberForm!: FormGroup;
  books: Book[] = [];

  // constructor(private fb: FormBuilder, private bookService: BookService)
  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
  ) {}

  ngOnInit(): void {
    this.memberForm = this.fb.group({
      firstname: ['', [Validators.required, Validators.minLength(3)]],
      lastname: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      cellnumber: ['', [Validators.required]],
      dateofbirth: ['', [Validators.required, Validators.pattern(/^\d{4}-\d{2}-\d{2}$/)]],
      address: [''],
    });

    this.bookService.getBooks().subscribe({
      next: (data: Book[]) => {
        this.books = data;
      },
      error: (err) => {
        console.error('Error fetching books.', err);
      },
    });
  }

  get firstname() {
    return this.memberForm.get('firstname');
  }
}
