import { Component, OnInit } from '@angular/core';
import { ProductsService} from '../products.service';
import { Item} from '../item';
@Component({
  selector: 'app-newproduct',
  templateUrl: './newproduct.component.html',
  styleUrls: ['./newproduct.component.scss']
})
export class NewproductComponent implements OnInit {

  constructor(private productservice: ProductsService ) { }

  ngOnInit() {
  }
  add(urlname: string): void {
    const temp: Item = {name: 'test' , url: urlname , price: 2000 , unit: 'test' } as Item;
   // this.productservice.addItem(temp).subscribe(this.productservice.pushin(item));
   // deletable
   console.log('seffdds');
   console.log(temp);
   this.productservice.addItem(temp).subscribe(value => console.log(value));
  }
}

/*
const newHero: Hero = { name } as Hero;
this.heroesService.addHero(newHero)
  .subscribe(hero => this.heroes.push(hero));
*/
