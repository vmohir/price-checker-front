import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../services/products.service';
import { ProductItem } from '../interfaces';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  items: ProductItem[];
  constructor(private productservice: ProductsService) {
    productservice.itemdelete$.subscribe(item => {
      this.items.splice(this.items.indexOf(item), 1);
    });
   }

  ngOnInit() {
    this.getitems();
  }
  getitems(): void {
     this.productservice.getItems().subscribe(itemss => this.items = itemss);
  }
}
