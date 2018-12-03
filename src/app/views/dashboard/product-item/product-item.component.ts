import { Component, OnInit, Input } from '@angular/core';
import { ProductItem } from '@app/interfaces';
import { ProductsService } from '@app/services/products.service';
import { ComponentsParentComponent } from '@app/classes/components-parent.component';

@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.scss']
})
export class ProductItemComponent extends ComponentsParentComponent implements OnInit {
  @Input() myitem: ProductItem;
  currencies = this.constants.currencies;
  public show = false;
  constructor(private productservice: ProductsService) {
    super();
  }

  ngOnInit() {
    super.ngOnInit();
  }
  deleteProduct() {
    this.productservice
      .deletefromserver(this.myitem)
      .pipe(this.reqPipe())
      .subscribe(response => {
        this.productservice.deletefromdashboard(this.myitem);
      });
  }
}
