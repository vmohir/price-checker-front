import { Component, OnInit } from '@angular/core';
import { ProductsService } from '@app/services/products.service';
import { ProductItem, NavMenu } from '@app/interfaces';
import { productListAnim } from '@app/animations';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  animations: [productListAnim]
})
export class DashboardComponent implements OnInit {
  items: ProductItem[] = [];
  current: NavMenu = 'list';
  constructor(private productservice: ProductsService) {}

  ngOnInit() {
    this.getitems();
    this.productservice.itemdelete$.subscribe(item => {
      this.items.splice(this.items.indexOf(item), 1);
    });
  }
  getitems(): void {
    this.productservice.getItems().subscribe(itemss => (this.items = itemss));
  }
  // changeNav(nav: NavMenu) {
  //   this.current = nav;
  // }

  get showList() {
    return this.current === 'list';
  }
  get showTest() {
    return this.current === 'test';
  }
}
