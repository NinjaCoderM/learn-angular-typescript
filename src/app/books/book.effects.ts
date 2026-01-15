import {inject, Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {BookService} from './book.service';
import {AddBook, AddBookFailure, AddBookSuccess} from './book.actions';
import {catchError, map, mergeMap, of, tap} from 'rxjs';

@Injectable()
export class BookEffects {
  private actions$ = inject(Actions);
  private bookService = inject(BookService);
  addBook$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AddBook),
      mergeMap(action =>
        this.bookService.addBook({
          id: action.id,
          title: action.title,
          author: action.author
        }).pipe(
          map(savedBook => AddBookSuccess(savedBook)),
          catchError(error => of(AddBookFailure({ error })))
        )
      )
    )
  );
  addBookFailureLog$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AddBookFailure),
        tap(({ error }) => console.error('AddBook failed', error))
      ),
    { dispatch: false }
  );

}
