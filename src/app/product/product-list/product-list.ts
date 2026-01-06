import {Component, OnInit} from '@angular/core';
import {ProductService} from '../product';
import {Product} from '../module/product';

@Component({
  selector: 'app-product-list',
  imports: [],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
    products: Product[] = [];
    constructor(private productService: ProductService) { }
    ngOnInit(): void {
      this.productService.getProducts().subscribe(products => {
        console.log(products);
        this.products = products;
      })
    }
}
