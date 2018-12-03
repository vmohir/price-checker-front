import { Injectable } from '@angular/core';
import { ErrorHandlerMessages } from '@app/interfaces';

@Injectable({
  providedIn: 'root'
})
export class ConstantsService {
  // Media Queries --------------------------------------------------------------------------
  readonly mediaQueries = {
    sm: 576,
    md: 768,
    lg: 992,
    xl: 1200
  };
  readonly errorHandlerMessages: { [key: string]: ErrorHandlerMessages } = {};
  currencies = {
    IRR: 'CURRENCY.TOMAN'
  };

  constructor() {}
}
