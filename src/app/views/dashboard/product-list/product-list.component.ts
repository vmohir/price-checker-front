import { Component, OnInit } from '@angular/core';
import { ProductsService } from '@app/services/products.service';
import { ProductItem } from '@app/interfaces';
import { UtilityService } from '@app/services/utility.service';
import { productListAnim } from '@app/animations';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
  animations: [productListAnim]
})
export class ProductListComponent implements OnInit {
  products: ProductItem[] = [];
  constructor(private productService: ProductsService, private utilities: UtilityService) {}

  ngOnInit() {
    this.getitems();
    this.productService.$prlistChange.subscribe(productList => {
      this.products = productList;
    });
  }

  getitems(): void {
    this.productService.getProductsList().subscribe(response => {
      this.products = response.data.map(pr => ({ ...pr, tomanPrice: this.utilities.getTomanPrice(pr) }));
    });
  }
}
