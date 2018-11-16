import { Component, OnInit } from '@angular/core';
import { ProductsService } from '@app/services/products.service';
import { ProductItem, NavMenu } from '@app/interfaces';
import { productListAnim } from '@app/animations';
import { UtilityService } from '@app/services/utility.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  current: NavMenu = 'list';
  constructor(private productservice: ProductsService, private utilities: UtilityService) {}

  ngOnInit() {}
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
