import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../services/products.service';
import { ProductItem } from '../interfaces';
import {
  trigger,
  style,
  transition,
  animate,
  keyframes,
  query,
  stagger
} from '@angular/animations';
export type NavMenu = 'list' | 'test';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  animations: [
    trigger('listAnimation', [
      transition('* => *', [
        query(':enter', style({ opacity: 0 }), { optional: true }),

        query(
          ':enter',
          stagger('500ms', [
            animate(
              '1s ease-in',
              keyframes([
                style({ opacity: 0, transform: 'translateY(-75%)', offset: 0 }),
                style({
                  opacity: 0.5,
                  transform: 'translateY(35px)',
                  offset: 0.3
                }),
                style({ opacity: 1, transform: 'translateY(0)', offset: 1.0 })
              ])
            )
          ]),
          { optional: true }
        )
      ])
    ])
  ]
})
export class DashboardComponent implements OnInit {
  items: ProductItem[];
  current: NavMenu = 'list';
  constructor(private productservice: ProductsService) {
    productservice.itemdelete$.subscribe(item => {
      this.items.splice(this.items.indexOf(item), 1);
    });
  }

  ngOnInit() {
    this.getitems();
  }
  getitems(): void {
    this.productservice.getItems().subscribe(itemss => (this.items = itemss));
  }
  changeNav(nav: NavMenu) {
    this.current = nav;
  }
  get showList() {
    return this.current === 'list';
  }
  get showTest() {
    return this.current === 'test';
  }
}
