import {Component, OnInit} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {IBook} from '../models/book.model';

@Component({
  selector: 'app-book',
  imports: [
    FormsModule
  ],
  templateUrl: './book.html',
  styleUrl: './book.css',
})
export class Book implements OnInit{
  newBookTitle: string = "";
  newBookAuthor: string = "";
  books: IBook[] = [];

  ngOnInit() {
    const stored = localStorage.getItem('books');
    if (stored) {
      this.books = JSON.parse(stored);
    }
  }

  addBook() {
    if(this.newBookTitle.length && this.newBookAuthor.length){
      this.books.push({id: crypto.randomUUID(), title: this.newBookTitle, author: this.newBookAuthor})
      this.newBookTitle="";
      this.newBookAuthor="";
      localStorage.setItem('books', JSON.stringify(this.books));
    }
  }

  delBook(id: string) {
    this.books = this.books.filter((book) => book.id !== id);
    localStorage.setItem('books', JSON.stringify(this.books));
  }
}
