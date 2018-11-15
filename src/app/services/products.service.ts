import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { Observable, Subject, BehaviorSubject } from 'rxjs';
import { ParentService } from './parent.service';
import { ProductItem, GetProductsRes } from '@app/interfaces';

@Injectable({
  providedIn: 'root'
})
export class ProductsService extends ParentService {
  private _prlist: ProductItem[] = [];
  $prlistChange = new BehaviorSubject<ProductItem[]>(this._prlist);
  get prlist(): ProductItem[] {
    return this._prlist;
  }
  set prlist(value: ProductItem[]) {
    this._prlist = value;
    this.$prlistChange.next(this._prlist);
  }

  constructor() {
    super();
  }

  private deleteitemsource = new Subject<ProductItem>();
  itemdelete$ = this.deleteitemsource.asObservable();

  getProductsList() {
    return this.getProductsListReq().pipe(
      map(prlist => {
        this.prlist = prlist.data;
        return prlist;
      })
    );
  }
  private getProductsListReq(): Observable<GetProductsRes> {
    return this.restApi.one('product', 'getlist').get();
  }

  addItem(url: string) {
    return this.addItemReq(url).pipe(
      map(data => {
        this.prlist = [...this.prlist, data];
        return data;
      })
    );
  }
  private addItemReq(url: string): Observable<any> {
    return this.restApi.one('product').post('add', { url: url });
  }

  deletefromserver(item: ProductItem): Observable<any> {
    return this.restApi.one('product', 'delete').remove({ id: item.id });
  }

  deletefromdashboard(item: ProductItem) {
    this.deleteitemsource.next(item);
  }
}
