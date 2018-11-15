import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { Observable, Subject } from 'rxjs';
import { ParentService } from './parent.service';
import { ProductItem } from '@app/interfaces';

@Injectable({
  providedIn: 'root'
})
export class ProductsService extends ParentService {
  prlist: any;

  constructor() {
    super();
  }

  private deleteitemsource = new Subject<ProductItem>();
  itemdelete$ = this.deleteitemsource.asObservable();

  getItems(): Observable<ProductItem[]> {
    return this.restApi
      .one('product', 'getlist')
      .getList()
      .pipe(
        map(prlist => {
          this.prlist = prlist;
          return prlist;
        })
      );
  }

  addItem(url: string): Observable<any> {
    return this.restApi.one('product', 'add').post('', { url: url });
  }

  deletefromserver(item: ProductItem): Observable<any> {
    return this.restApi.one('product', 'delete').remove({ id: item.id });
  }
  deletefromdashboard(item: ProductItem) {
    this.deleteitemsource.next(item);
  }
}
