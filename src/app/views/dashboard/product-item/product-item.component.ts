import { Component, OnInit, Input } from '@angular/core';
import { ProductItem } from '@app/interfaces';
import { ProductsService } from '@app/services/products.service';

@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.scss']
})
export class ProductItemComponent implements OnInit {
  @Input()
  myitem: ProductItem;
  public show = false;
  constructor(private productservice: ProductsService) {}

  ngOnInit() {}
  toggle(): void {
    this.show = !this.show;
  }
  deleteProduct(): void {
    this.productservice.deletefromserver(this.myitem).subscribe(response => {
      this.productservice.deletefromdashboard(this.myitem);
    });
  }
}
