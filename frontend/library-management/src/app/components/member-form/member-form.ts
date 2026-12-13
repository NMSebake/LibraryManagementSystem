import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Form, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookService } from '../../services/book';
import { Book } from '../../models/book.model';
import { Member } from '../../services/member';

@Component({
  selector: 'app-member-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './member-form.html',
  styleUrl: './member-form.css',
})
export class MemberForm implements OnInit {
  memberForm!: FormGroup;
  books: Book[] = [];
  members: Member[] = [];
  submissionSuccess: boolean = false;
  submissionError: string = '';

  // constructor(private fb: FormBuilder, private bookService: BookService)
  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
  ) {}

  ngOnInit(): void {
    this.memberForm = this.fb.group({
      firstname: ['', [Validators.required, Validators.minLength(3)]],
      lastname: ['', [Validators.required, Validators.minLength(2)]],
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

  get lastname() {
    return this.memberForm.get('lastname');
  }

  get email() {
    return this.memberForm.get('email');
  }

  get cellnumber() {
    return this.memberForm.get('cellnumber');
  }

  get dateofbirth() {
    return this.memberForm.get('dateofbirth');
  }

  get address() {
    return this.memberForm.get('address');
  }

  onSubmit(): void {
    if (this.memberForm.invalid) {
      return;
    }

    const newMember: Member = {
      id: 0,
      firstname: this.memberForm.value.firstname,
      lastname: this.memberForm.value.firstname,
      email: this.memberForm.value.email,
      cellnumber: this.memberForm.value.cellnumber,
      dateofbirth: this.memberForm.value.dateofbirth,
      address: this.memberForm.value.address,
    };

    this.bookService.addMember(newMember).subscribe({
      next: (member) => {
        (console.log('Member successfully added: ', member), (this.submissionSuccess = true));
        this.memberForm.reset();
      },
      error: (err) => {
        console.error('Error signing up member', err);
        this.submissionError = 'There was an error submitting your sign up form. Please try again.';
      },
    });
  }
}
