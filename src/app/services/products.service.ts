import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { Restangular } from 'ngx-restangular';
import { Item } from '../item';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  prlist: any;
  constructor(private rest: Restangular) {}
  getItems(): Observable<Item[]> {
    return this.rest
      .one('data')
      .getList()
      .pipe(
        map(prlist => {
          this.prlist = prlist;
          return prlist;
        })
      );
  }

  addItem(url: string): Observable<string> {
    return this.rest.all('data').post({ newurl: url });
  }
}
