import {Component, computed, OnInit, signal} from '@angular/core';
import {Cart} from '../service/cart';
import {Product} from '../../product/module/product';
import {MatListModule} from '@angular/material/list';
import {MatCardModule} from '@angular/material/card';
import {CurrencyPipe} from '@angular/common';
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'app-cart-view',
  imports: [
    MatListModule,
    MatCardModule,
    CurrencyPipe,
    MatButtonModule
  ],
  templateUrl: './cart-view.html',
  styleUrl: './cart-view.css',
})
export class CartView implements OnInit {
  cartItems = signal<Product[]>([])
  totalSum = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.price, 0)
  );
  constructor(private cart: Cart){}

  ngOnInit(): void {
    this.cart.getCartItems().subscribe(data=> this.cartItems.set(data))
  }
  clearCart(): void {
    this.cart.clearCart().subscribe();
  }
  checkout(): void {
    this.cart.checkout(this.cartItems()).subscribe();
  }
}
