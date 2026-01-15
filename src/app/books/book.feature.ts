import {createFeature, createReducer, on} from '@ngrx/store';
import {initialBookState} from './book.state';
import {AddBook, RemoveBook} from './book.actions';

export const bookFeature = createFeature({
  name: 'book',
  reducer: createReducer(
    initialBookState,

    on(AddBook, (state, book) => ({
      ...state,
      books: [...state.books, book],
    })),

    on(RemoveBook, (state, { bookId }) => ({
      ...state,
      books: state.books.filter(b => b.id !== bookId),
    }))
  ),
});
