import { Injectable } from '@angular/core';
import {Book} from '../models/book';
import {Observable, of, throwError} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BookService {
    addBook(book: Book): Observable<Book> {
      //return throwError(() => new Error('Not implemented'))
      return of(book);
    }
}
