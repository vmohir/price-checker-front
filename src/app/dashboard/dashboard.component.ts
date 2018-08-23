import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../services/products.service';
import { ProductItem } from '../interfaces';

export type NavMenu= 'list'|'test';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  items: ProductItem[];
  current: NavMenu = 'list';
  constructor(private productservice: ProductsService) {
    productservice.itemdelete$.subscribe(item => {
      this.items.splice(this.items.indexOf(item), 1);
    });
  }

  ngOnInit() {
    this.getitems();
  }
  getitems(): void {
    this.productservice.getItems().subscribe(itemss => (this.items = itemss));
  }
  changeNav(nav: NavMenu) {
    this.current = nav;
  }
  get showList() {
    return this.current === 'list';
  }
  get showTest() {
    return this.current === 'test';
  }
}
