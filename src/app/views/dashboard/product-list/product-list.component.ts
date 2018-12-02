import { Component, OnInit, ViewChild } from '@angular/core';
import { ProductsService } from '@app/services/products.service';
import { ProductItem } from '@app/interfaces';
import { childrenEnterPopIn } from '@app/animations';
import { ComponentsParentComponent } from '@app/classes/components-parent.component';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
  animations: [childrenEnterPopIn]
})
export class ProductListComponent extends ComponentsParentComponent implements OnInit {
  products: ProductItem[] = [];
  constructor(private productService: ProductsService) {
    super();
  }

  ngOnInit() {
    super.ngOnInit();
    this.getitems();
    this.productService.$prlistChange.subscribe(productList => {
      this.products = productList;
    });
  }

  @ViewChild('productListLoader') productListLoader;
  getitems() {
    this.productService
      .getProductsList()
      .pipe(this.reqPipe(this.productListLoader))
      .subscribe(response => {
        this.products = response.data.map(pr => ({ ...pr, tomanPrice: this.utilities.getTomanPrice(pr) }));
      });
  }
}
