import {Component, OnInit, signal} from '@angular/core';
import {ProductService} from '../product';
import {Product} from '../module/product';
import {
  MatCard, MatCardContent, MatCardImage,
  MatCardSubtitle, MatCardTitle

} from '@angular/material/card';
import { CurrencyPipe} from '@angular/common';
import {Cart} from '../../cart/service/cart';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  selector: 'app-product-list',
  imports: [
    MatCardSubtitle,
    MatCard,
    MatCardContent,
    MatCardTitle,
    MatCardImage,
    CurrencyPipe,
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  products = signal<Product[]>([]);
    constructor(private productService: ProductService, private cartService: Cart, private snackBar: MatSnackBar) { }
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
    addToCart(product: Product) {
      this.cartService.addToCart(product).subscribe({
        next: () => {
            this.snackBar.open(`Added to cart: ${product.name}`, "", {
              duration: 2000,
              horizontalPosition: 'right',
              verticalPosition:'top'
            })
        }
      });
    }
}
