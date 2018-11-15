import { Injectable } from '@angular/core';
import { ProductItem } from '@app/interfaces';

@Injectable({
  providedIn: 'root'
})
export class UtilityService {
  constructor() {}

  getTomanPrice(product: ProductItem) {
    return product.unit === 'IRR' ? product.price / 10 : product.price;
  }
}
