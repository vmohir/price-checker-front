import { Injectable } from '@angular/core';
import { PageService } from '@app/services/page.service';
import { ConstantsService } from '@app/services/constants.service';
import { ErrorHandlerMessages } from '@app/interfaces';

@Injectable({
  providedIn: 'root'
})
export class ErrorHandlerService {
  private _shared({ e, status }, ...args): boolean {
    let errorMsg: ErrorHandlerMessages;
    const constantMsg = this.constants.errorHandlerMessages[e.message];

    if (constantMsg) {
      errorMsg = constantMsg;
    } else if (status === 500) {
      errorMsg = 'ERROR.SHARED.INTERNAL_SERVER_ERROR';
    } else if (status === 401) {
      errorMsg = 'ERROR.SHARED.ACCESS_DENIED';
    } else if (status === 403 && e.error === 'access_denied') {
      errorMsg = 'ERROR.SHARED.ACCESS_DENIED';
    } else if (status === 400 && e.error === 'invalid_grant') {
      errorMsg = 'ERROR.LOGIN.BAD_CREDENTIALS';
    } else if (status === 413) {
      errorMsg = 'ERROR.SHARED.PAYLOAD_TO_LARGE';
    } else {
      return false;
    }

    this.sendErrorMessage(errorMsg);
    return true;
  }
  constructor(public page: PageService, private constants: ConstantsService) {}
  sendErrorMessage(errorMsg: ErrorHandlerMessages) {
    if (errorMsg && typeof errorMsg === 'string') {
      this.page.error(`${errorMsg}.T`, `${errorMsg}.C`);
    } else if (errorMsg && typeof errorMsg === 'object' && errorMsg.type && errorMsg.message) {
      this.page.notify(errorMsg.type, `${errorMsg.message}.T`, `${errorMsg.message}.C`);
    }
  }

  customErrorHandle(errorObj: any, customMessages: { [key: string]: string | { message?: string; function?: () => any } }): boolean {
    const { status, error: e } = errorObj;
    const customMsg = customMessages[e.message];
    let errorMsg: ErrorHandlerMessages;

    if (customMsg && typeof customMsg === 'string') {
      errorMsg = customMsg;
    } else if (customMsg && typeof customMsg === 'object') {
      if (customMsg.function) {
        customMsg.function();
      }
      if (customMsg.message) {
        errorMsg = customMsg.message;
      }
    } else {
      return this._shared({ e, status });
    }

    this.sendErrorMessage(errorMsg);
    return true;
  }

  @sharedErrorHandler()
  shared({ e, status }, ...args) {}
}

export function sharedErrorHandler(runBefore: boolean = false) {
  return function(target: ErrorHandlerService, propertyKey: string, descriptor: TypedPropertyDescriptor<any>) {
    const originalMethod = descriptor.value;
    descriptor.value = function(...args: any[]) {
      // `this` refers to the instance of the class

      const errorObj = args[0];
      const { status, error: e } = errorObj;
      let newArgs = [{ errorObj, status, e }, ...args];

      let origResult, sharedResult;

      if (status && e) {
        if (runBefore) {
          sharedResult = this._shared(...newArgs);
          if (sharedResult === true) return true;
          origResult = originalMethod.apply(this, newArgs);
        } else {
          origResult = originalMethod.apply(this, newArgs);
          if (origResult === true) return true;
          sharedResult = this._shared(...newArgs);
        }

        if (sharedResult === true || origResult === true) return true;
      }

      console.error('unhandled error', errorObj);
      this.sendErrorMessage('ERROR.SHARED.GENERAL_ERROR');
    };

    return descriptor;
  };
}
