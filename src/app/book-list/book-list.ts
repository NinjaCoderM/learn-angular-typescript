import {Component, Signal} from '@angular/core';
import {Store} from '@ngrx/store';
import {Book} from '../models/book';
import {AddBook, RemoveBook} from '../books/book.actions';
import {bookFeature} from '../books/book.feature';

@Component({
  selector: 'app-book-list',
  imports: [],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList {
  readonly books: Signal<Book[]>

  constructor(private store: Store) {
    this.books = this.store.selectSignal(bookFeature.selectBooks);
  }
   addBook(title: string, author: string) {
      this.store.dispatch(AddBook({id: crypto.randomUUID(), title, author}));
   }
   removeBook(bookId: string) {
     this.store.dispatch(RemoveBook({bookId}));
   }


}
