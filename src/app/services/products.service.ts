import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { Restangular } from 'ngx-restangular';
import { ProductItem } from '../interfaces';
import { Observable,  Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  prlist: any;
  constructor(private rest: Restangular) {}
  private deleteitemsource = new Subject<ProductItem> ();
  itemdelete$ = this.deleteitemsource.asObservable();

  getItems(): Observable<ProductItem[]> {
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

  deletefromserver (item: ProductItem): Observable<any> {
    const url = JSON.stringify(item);
    return this.rest.one('data').remove(url);
    //////// ????????????????
  }
  deletefromdashboard(item: ProductItem) {
    this.deleteitemsource.next(item);
  }
}
