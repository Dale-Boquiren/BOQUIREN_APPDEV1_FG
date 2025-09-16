import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  imports: [RouterModule,CommonModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  products = [
    { id: 1, name: 'Laptop', price: 45000, stock: 5 },
    { id: 2, name: 'Phone', price: 25000, stock: 10 },
    { id: 3, name: 'Headphones', price: 3000, stock: 15 },
  ];

  cart: any[] = [];

  addToCart(product: any) {
    this.cart.push(product);
  }
}
