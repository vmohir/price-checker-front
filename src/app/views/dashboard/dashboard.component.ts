import { Component, OnInit } from '@angular/core';
import { ProductsService } from '@app/services/products.service';
import { ProductItem, NavMenu } from '@app/interfaces';
import { productListAnim } from '@app/animations';
import { UtilityService } from '@app/services/utility.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  animations: [productListAnim]
})
export class DashboardComponent implements OnInit {
  products: ProductItem[] = [];
  current: NavMenu = 'list';
  constructor(private productservice: ProductsService, private utilities: UtilityService) {}

  ngOnInit() {
    this.getitems();
    this.productservice.$prlistChange.subscribe(productList => {
      this.products = productList;
    });
  }
  getitems(): void {
    this.productservice.getProductsList().subscribe(response => {
      this.products = response.data.map(pr => ({ ...pr, tomanPrice: this.utilities.getTomanPrice(pr) }));
    });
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
