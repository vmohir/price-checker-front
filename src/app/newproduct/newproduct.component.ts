import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../services/products.service';
import { ProductItem } from '../interfaces';
@Component({
  selector: 'app-newproduct',
  templateUrl: './newproduct.component.html',
  styleUrls: ['./newproduct.component.scss']
})
export class NewproductComponent implements OnInit {
  constructor(private productservice: ProductsService) {}

  ngOnInit() {}
  add(url: string): void {
    this.productservice.addItem(url).subscribe(value => console.log(value));
  }
}

/*
const newHero: Hero = { name } as Hero;
this.heroesService.addHero(newHero)
  .subscribe(hero => this.heroes.push(hero));
*/
