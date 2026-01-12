import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {Product} from '../../product/module/product';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Cart {

  constructor(private http: HttpClient) {}
  addToCart(product: Product): Observable<Product> {
    return this.http.post<Product>(`${environment.apiUrl}/cart`, product)
  }
  getCartItems(): Observable<Product[]> {
    return this.http.get<Product[]>(`${environment.apiUrl}/cart`)
  }
  clearCart(): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/cart`)
  }
  checkout(products: Product[]): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/checkout`, products)
  }

}
