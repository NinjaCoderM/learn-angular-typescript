import {Component, OnInit, signal} from '@angular/core';
import {ProductService} from '../product';
import {Product} from '../module/product';
import {
  MatCard, MatCardContent, MatCardImage,
  MatCardSubtitle, MatCardTitle

} from '@angular/material/card';
import {Observable, of} from 'rxjs';
import {AsyncPipe, CurrencyPipe} from '@angular/common';

@Component({
  selector: 'app-product-list',
  imports: [
    MatCardSubtitle,
    MatCard,
    MatCardContent,
    MatCardTitle,
    MatCardImage,
    AsyncPipe,
    CurrencyPipe,
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  products = signal<Product[]>([]);
    constructor(private productService: ProductService) { }
    ngOnInit(): void {
      this.productService.getProducts().subscribe({
        next: products => {
          this.products.set(products);
        },
        error: err => {
          console.error('Fehler im Component', err);
        }
      })
    }
}
