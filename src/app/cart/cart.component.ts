import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CommonModule,RouterModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit{
  productId: number | null = null;
  product: any = null;

  products = [
    {id: 1, name: "Laptop", price: 30000, stock: "5"},
    {id: 2, name: "TV", price: 48000, stock: "3"},
    {id: 3, name: "Headset", price: 4000, stock: "10"},
    {id: 4, name: "Keyboar", price: 2000, stock: "5"},
    {id: 5, name: "Mouse", price: 500, stock: "6"}
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.products.find(p => p.id === this.productId);
  }
}
