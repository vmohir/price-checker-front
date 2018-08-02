import { Component, OnInit , Input} from '@angular/core';
import {Item} from '../item';
import {ProductsService} from '../products.service';


@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.scss']
})
export class ProductItemComponent implements OnInit {
  @Input() myitem: Item;
  public show = false;
  constructor(private productservice: ProductsService) { }

  ngOnInit() {
  }
  toggle(): void {
   this.show = !this.show;
  }
  delete(): void {
     this.productservice.deletefromserver(this.myitem).subscribe();
     this.productservice.deletefromdashboard(this.myitem);
   }
}
