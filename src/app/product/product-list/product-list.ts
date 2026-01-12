import {Component, computed, OnInit, signal} from '@angular/core';
import {ProductService} from '../product';
import {Product} from '../module/product';
import {
  MatCard, MatCardContent, MatCardImage,
  MatCardSubtitle, MatCardTitle

} from '@angular/material/card';
import { CurrencyPipe} from '@angular/common';
import {Cart} from '../../cart/service/cart';
import {MatSnackBar} from '@angular/material/snack-bar';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';

@Component({
  selector: 'app-product-list',
  imports: [
    MatCardSubtitle,
    MatCard,
    MatCardContent,
    MatCardTitle,
    MatCardImage,
    CurrencyPipe,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  products = signal<Product[]>([]);
  searchTerm = signal<string>('');
  sortOrder = signal<'asc' | 'desc' | 'none'>('none');
  filteredProducts= computed(() =>
    {
      const result = this.products()
        .filter(p => p.name.toLowerCase().includes(this.searchTerm().toLowerCase()));

      // Bedingtes Sortieren
      if (this.sortOrder() === 'asc') {
        return result.sort((a, b) => a.price - b.price);
      } else if (this.sortOrder() === 'desc') {
        return result.sort((a, b) => b.price - a.price);
      } else {
        return result; // keine Sortierung
      }
    }
  )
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
    applyFilter(event: Event) {
      let searchTerm = (event.target as HTMLInputElement).value;
      this.searchTerm.set(searchTerm.toLowerCase());
    }
    sortProducts(sortValue: 'asc' | 'desc' | 'none'){
      this.sortOrder.set(sortValue);
    }
}
