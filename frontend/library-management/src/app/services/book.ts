import { Injectable } from '@angular/core';
import { Book } from '../models/book.model';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { Member } from './member';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  books: Book[] = [];
  private baseURL = 'Http://localhost:3001';

  constructor(private http: HttpClient) {}

  getBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(`${this.baseURL}/books`).pipe(
      catchError((error) => {
        console.error('Error retrieving books:', error);
        return throwError(() => error);
      }),
    );
  }

  getBookbyId(id: number): Observable<Book> {
    return this.http.get<Book>(`${this.baseURL}/books/${id}`).pipe(
      catchError((error) => {
        console.error('Error retrieving book:', error);

        return throwError(() => error);
      }),
    );
  }

  addMember(member: Member): Observable<Member> {
    return this.http.post<Member>(`${this.baseURL}/members`, member);
  }
}
