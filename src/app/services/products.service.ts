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
      .one('api/product/getlist')
      .getList()
      .pipe(
        map(prlist => {
          this.prlist = prlist;
          return prlist;
        })
      );
  }

  addItem(url: string): Observable<string> {
    return this.rest.all('api/product/add').post({ url: url });
  }

  deletefromserver (item: ProductItem): Observable<any> {
    return this.rest.one('api/product/delete').remove({ id: item.id});
  }
  deletefromdashboard(item: ProductItem) {
    this.deleteitemsource.next(item);
  }
}
