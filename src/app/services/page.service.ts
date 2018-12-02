import { Injectable } from '@angular/core';
import { PageServiceParent } from '@app/classes/page-service-parent';

@Injectable({
  providedIn: 'root'
})
export class PageService extends PageServiceParent {
  constructor() {
    super();
  }
}
