import { OnInit, OnDestroy, HostBinding } from '@angular/core';
import { UtilityService } from '@app/services/utility.service';
import { ConstantsService } from '@app/services/constants.service';
import { AppInjector } from '@app/app-injector';
import { TranslateService } from '@ngx-translate/core';
import { PageService } from '@app/services/page.service';
import { Subscription, throwError, MonoTypeOperatorFunction } from 'rxjs';
import { WindowOptions, PageOptions } from '@app/interfaces';
import { ErrorHandlerService } from '@app/services/error-handler.service';
import { takeUntil, catchError, tap } from 'rxjs/operators';
import { AnonymousSubject, Subject } from 'rxjs/internal/Subject';
import { LoaderDirective } from '@app/directives/loader/loader.directive';

export abstract class ComponentsParentComponent implements OnInit, OnDestroy {
  protected subscriptions = new Subscription();
  protected utilities: UtilityService;
  constants: ConstantsService;
  protected translate: TranslateService;
  protected page: PageService;
  protected errorHandler: ErrorHandlerService;

  windowOptions: WindowOptions = {};

  private _pageOptions: PageOptions = {};
  get pageOptions(): PageOptions {
    return this._pageOptions;
  }
  set pageOptions(value: PageOptions) {
    this.pageDirectionRTL = this.pageOptions.dirRTL;
    this._pageOptions = value;
  }

  @HostBinding('class.dir-rtl')
  private pageDirectionRTL: boolean = false;

  constructor(componentsOptions: any = {}) {
    this.utilities = AppInjector.get(UtilityService);
    this.constants = AppInjector.get(ConstantsService);
    this.translate = AppInjector.get(TranslateService);
    this.errorHandler = AppInjector.get(ErrorHandlerService);
    this.page = AppInjector.get(PageService);
  }
  onWindowOptionsChange() {}
  onPageOptionsChange() {}

  ngOnInit() {
    this.subscriptions.add(
      this.page.$windowOptions.subscribe(item => {
        this.windowOptions = item;
        this.onWindowOptionsChange();
      })
    );
    this.subscriptions.add(
      this.page.$pageOptions.subscribe(item => {
        this.pageOptions = item;
        this.onPageOptionsChange();
      })
    );
  }

  protected _$destroyed = new Subject<any>();
  ngOnDestroy() {
    this._$destroyed.next();
    this.subscriptions.unsubscribe();
  }

  reqPipe<T>(loader?: LoaderDirective | string, { enCatchError = true, preventParallel = false } = {}): MonoTypeOperatorFunction<T> {
    if (preventParallel) {
      if (this.isLoaderActive(loader, true)) return;
    }
    this.setLoader(loader, true);

    return (source: AnonymousSubject<any>) => {
      return source.pipe(
        takeUntil(this._$destroyed),
        tap(data => {
          this.setLoader(loader, false);
        }),
        catchError(error => {
          if (enCatchError) {
            this.setLoader(loader, false);
            this.errorHandler.shared(error, loader);
          }
          return throwError(error);
        })
      );
    };
  }

  protected isLoaderActive(loader: string | LoaderDirective, value: boolean): boolean {
    if (loader == undefined) return false;
    return (typeof loader === 'string' && this[loader] === value) || (typeof loader === 'object' && loader.is === value);
  }
  protected setLoader(loader: string | LoaderDirective, value: boolean) {
    if (loader == undefined) return;
    if (typeof loader === 'string') {
      // timeout so that angular change detection counts it as a change
      setTimeout(() => (this[loader] = value), 0);
    } else if (typeof loader === 'object') {
      loader.is = value;
    }
  }
}
