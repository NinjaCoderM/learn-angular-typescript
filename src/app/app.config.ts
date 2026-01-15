import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import {provideState, provideStore} from '@ngrx/store';
import {bookFeature} from './books/book.feature';
import {provideEffects} from '@ngrx/effects';
import {BookEffects} from './books/book.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideStore(),
    provideState(bookFeature),
    provideEffects(BookEffects)
  ]
};
