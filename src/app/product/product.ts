import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {catchError, Observable, throwError} from 'rxjs';
import {Product} from './module/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}
  getProducts() :Observable<Product[]>{
    return this.http.get<Product[]>(this.apiUrl+"/products")
      .pipe(
        catchError(err => {
          console.error('getProducts fehlgeschlagen', err);
          return throwError(() => err);
        })
      );
  }
}
