import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../services/products.service';
import { Item } from '../item';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  items: Item[];
  constructor(private productservice: ProductsService) {}

  ngOnInit() {
    this.getitems();
  }
  getitems(): void {
    this.productservice.getItems().subscribe(itemss => (this.items = itemss));
    // this.productservice.getItems().subscribe();
  }
}
