import { Component, OnInit , Input} from '@angular/core';
import {Item} from '../item';

@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.scss']
})
export class ProductItemComponent implements OnInit {
  @Input() myitem: Item;
  public show = false;
  constructor() { }

  ngOnInit() {
  }
  toggle(): void {
   this.show = !this.show;
  }

}
