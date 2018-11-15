import { Observable, ObservableInput } from 'rxjs';

// Type definitions for Restangular v1.5.0
// Project: https://github.com/mgonto/restangular
// Definitions by: Boris Yankov <https://github.com/borisyankov>
// Definitions: https://github.com/DefinitelyTyped/DefinitelyTyped
// TypeScript Version: 2.3

// Support AMD require (copying angular.d.ts approach)
// allows for import { IRequestConfig } from 'restangular' ES6 approach

export interface IResponse {
  status: number;
  data: any;
  headers(name: string): string;
  config: {
    method: string;
    url: string;
    params: any;
  };
  request?: any; // nemidonam
  repeatRequest?: (request: any) => ObservableInput<IResponse>; // nemidonam
}

export interface IProvider {
  setBaseUrl(baseUrl: string): IProvider;
  setExtraFields(fields: string[]): IProvider;
  setParentless(parentless: boolean, routes: string[]): IProvider;
  setDefaultHttpFields(httpFields: any): IProvider;
  addElementTransformer(route: string, transformer: Function): IProvider;
  addElementTransformer(route: string, isCollection: boolean, transformer: Function): IProvider;
  setTransformOnlyServerElements(active: boolean): IProvider;
  setOnElemRestangularized(
    callback: (elem: any, isCollection: boolean, what: string, restangular: IService) => any
  ): IProvider;
  setResponseInterceptor(
    responseInterceptor: (
      data: any,
      operation: string,
      what: string,
      url: string,
      response: IResponse,
      deferred: any
    ) => // deferred: angular.IDeferred<any>
    any
  ): IProvider;
  setResponseExtractor(
    responseInterceptor: (
      data: any,
      operation: string,
      what: string,
      url: string,
      response: IResponse,
      deferred: any
    ) => // deferred: angular.IDeferred<any>
    any
  ): IProvider;
  addResponseInterceptor(
    responseInterceptor: (
      data: any,
      operation: string,
      what: string,
      url: string,
      response: IResponse,
      deferred: any
    ) => // deferred: angular.IDeferred<any>
    any
  ): IProvider;
  setRequestInterceptor(
    requestInterceptor: (element: any, operation: string, what: string, url: string) => any
  ): IProvider;
  addRequestInterceptor(
    requestInterceptor: (element: any, operation: string, what: string, url: string) => any
  ): IProvider;
  setFullRequestInterceptor(
    fullRequestInterceptor: (
      element: any,
      operation: string,
      what: string,
      url: string,
      headers: any,
      params?: any,
      httpConfig?: any
    ) => // httpConfig: angular.IRequestShortcutConfig
    { element: any; headers: any; params: any }
  ): IProvider;
  addFullRequestInterceptor(
    requestInterceptor: (
      element: any,
      operation: string,
      what: string,
      url?: string,
      headers?: any,
      params?: any,
      // httpConfig?: angular.IRequestShortcutConfig
      httpConfig?: any
    ) => // { headers: any; params: any; element: any; httpConfig: angular.IRequestShortcutConfig }
    { headers?: any; params?: any; element?: any; httpConfig?: any }
  ): IProvider;
  setErrorInterceptor(
    errorInterceptor: (
      response: IResponse,
      deferred: any,
      // deferred: angular.IDeferred<any>,
      responseHandler: (response: IResponse) => any
    ) => any
  ): IProvider;
  addErrorInterceptor(
    errorInterceptor: (
      response: IResponse,
      deferred: any,
      // deferred: angular.IDeferred<any>,
      responseHandler: (response: IResponse) => any
    ) => any
  ): IProvider;
  setRestangularFields(fields: { [fieldName: string]: string }): IProvider;
  setMethodOverriders(overriders: string[]): IProvider;
  setJsonp(jsonp: boolean): IProvider;
  setDefaultRequestParams(params: any): IProvider;
  setDefaultRequestParams(method: string, params: any): IProvider;
  setDefaultRequestParams(methods: string[], params: any): IProvider;
  setFullResponse(fullResponse: boolean): IProvider;
  setDefaultHeaders(headers: any): IProvider;
  setRequestSuffix(suffix: string): IProvider;
  setUseCannonicalId(useCannonicalId: boolean): IProvider;
  setEncodeIds(encode: boolean): IProvider;
  setSelfLinkAbsoluteUrl(value: boolean): IProvider;
  setParentless(value: any): IProvider;
  setPlainByDefault(isPlain: boolean): IProvider;
  extendModel(route: string, extender: (model: IElement) => any): IProvider;
  extendCollection(route: string, extender: (collection: ICollection) => any): IProvider;
}

export interface ICustom {
  customGET(path: string, params?: any, headers?: any): Observable<any>;
  customGETLIST(path: string, params?: any, headers?: any): Observable<any>;
  customDELETE(path: string, params?: any, headers?: any): Observable<any>;
  customPOST(elem?: any, path?: string, params?: any, headers?: any): Observable<any>;
  customPUT(elem?: any, path?: string, params?: any, headers?: any): Observable<any>;
  customPATCH(elem?: any, path?: string, params?: any, headers?: any): Observable<any>;
  customOperation(operation: string, path: string, params?: any, headers?: any, elem?: any): Observable<any>;
  addRestangularMethod(
    name: string,
    operation: string,
    path?: string,
    params?: any,
    headers?: any,
    elem?: any
  ): Observable<any>;
}

export interface IService extends ICustom, IProvider {
  one(route: string, id?: number): IElement;
  one(route: string, id?: string): IElement;
  oneUrl(route: string, url: string): IElement;
  all(route: string): ICollection;
  allUrl(route: string, url: string): ICollection;
  copy(fromElement: any): IElement;
  withConfig(configurer: (RestangularProvider: IProvider) => any): IService;
  restangularizeElement(parent: any, element: any, route: string, collection?: any, reqParams?: any): IElement;
  restangularizeCollection(parent: any, element: any, route: string): ICollection;
  service(route: string, parent?: any): IScopedService;
  stripRestangular(element: any): any;
}

export interface IScopedService extends IService {
  one(id: number): IElement;
  one(id: string): IElement;
  post(elementToPost: any, queryParams?: any, headers?: any): Observable<any>;
  post<T>(elementToPost: T, queryParams?: any, headers?: any): Observable<T>;
  getList(queryParams?: any, headers?: any): Observable<any>;
  getList<T>(queryParams?: any, headers?: any): Observable<T>;
}

export interface IElement extends IService {
  get(queryParams?: any, headers?: any): Observable<any>;
  get<T>(queryParams?: any, headers?: any): Observable<T>;
  getList(subElement?: any, queryParams?: any, headers?: any): Observable<any>;
  getList<T>(subElement?: any, queryParams?: any, headers?: any): Observable<T>;
  put(queryParams?: any, headers?: any): Observable<any>;
  post(subElement: any, elementToPost?: any, queryParams?: any, headers?: any): Observable<any>;
  post<T>(subElement: any, elementToPost: T, queryParams?: any, headers?: any): Observable<T>;
  remove(queryParams?: any, headers?: any): Observable<any>;
  head(queryParams?: any, headers?: any): Observable<any>;
  trace(queryParams?: any, headers?: any): Observable<any>;
  options(queryParams?: any, headers?: any): Observable<any>;
  patch(queryParams?: any, headers?: any): Observable<any>;
  clone(): IElement;
  plain(): any;
  plain<T>(): T;
  // withHttpConfig(httpConfig: angular.IRequestShortcutConfig): IElement;
  save(queryParams?: any, headers?: any): Observable<any>;
  getRestangularUrl(): string;
  getRequestedUrl(): string;
  route?: string;
  id?: number | string;
  reqParams?: any;
}

export interface ICollection extends IService, Array<any> {
  getList(queryParams?: any, headers?: any): Observable<any>;
  getList<T>(queryParams?: any, headers?: any): Observable<T>;
  post(elementToPost: any, queryParams?: any, headers?: any): Observable<any>;
  post<T>(elementToPost: T, queryParams?: any, headers?: any): Observable<T>;
  head(queryParams?: any, headers?: any): Observable<any>;
  trace(queryParams?: any, headers?: any): Observable<any>;
  options(queryParams?: any, headers?: any): Observable<any>;
  patch(queryParams?: any, headers?: any): Observable<any>;
  putElement(idx: any, params: any, headers: any): Observable<any>;
  // withHttpConfig(httpConfig: angular.IRequestShortcutConfig): ICollection;
  clone(): ICollection;
  plain(): any;
  plain<T>(): T[];
  getRestangularUrl(): string;
  getRequestedUrl(): string;
}
