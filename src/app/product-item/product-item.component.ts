import { Component, OnInit, Input } from '@angular/core';
import { ProductItem } from '../interfaces';

@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.scss']
})
export class ProductItemComponent implements OnInit {
  @Input() myitem: ProductItem;
  public show = false;
  constructor() {}

  ngOnInit() {}
  toggle(): void {
    this.show = !this.show;
  }
}
