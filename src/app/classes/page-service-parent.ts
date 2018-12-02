import { NotificationsService } from 'angular2-notifications';
import { TranslateService } from '@ngx-translate/core';
import { Title } from '@angular/platform-browser';
import { ConstantsService } from '@app/services/constants.service';
import { AppInjector } from '@app/app-injector';
import { NotificationsOptions, PageOptions, WindowOptions } from '@app/interfaces';
import { ReplaySubject } from 'rxjs';

export class PageServiceParent {
  protected bodyElm: HTMLBodyElement;
  protected siteName: string;
  protected notificationService: NotificationsService;
  protected translate: TranslateService;
  protected titleService: Title;
  protected constants: ConstantsService;
  pageOptions: PageOptions = { backgroundColor: '#fff', dirRTL: false, sidebarVisible: true };
  constructor() {
    this.notificationService = AppInjector.get(NotificationsService);
    this.translate = AppInjector.get(TranslateService);
    this.titleService = AppInjector.get(Title);
    this.constants = AppInjector.get(ConstantsService);

    this.bodyElm = document.querySelector('body');
    this.configWindowOptions();
    this.emit$PageOptions();
  }

  /**
   * Page options
   */
  private _$pageOptionsChange: ReplaySubject<PageOptions> = new ReplaySubject<PageOptions>();
  protected emit$PageOptions() {
    this._$pageOptionsChange.next(this.pageOptions);
  }
  get $pageOptions() {
    return this._$pageOptionsChange;
  }

  setPageBackgroundColor(color = '#fff') {
    this.pageOptions.backgroundColor = color;
    this.emit$PageOptions();
  }

  private readonly ltrLangs = ['en'];
  private readonly rtlLangs = ['fa'];

  changeLang(lang: string) {
    this.pageOptions.dirRTL = this.ltrLangs.find(x => x === lang) == undefined;
    this.updateBodyDir();
    this.emit$PageOptions();
    this.translate.use(lang);
    this.translateSiteName();
  }
  protected updateBodyDir() {
    if (this.pageOptions.dirRTL) {
      this.bodyElm.classList.add('dir-rtl');
    } else {
      this.bodyElm.classList.remove('dir-rtl');
    }
  }

  private translateSiteName() {
    this.translate.get('SHARED.SITE_NAME').subscribe((result: string) => {
      this.siteName = result;
      if (this.lastPageTitle) this.setTitle();
    });
  }

  /**
   * Window options
   */
  windowOptions: WindowOptions;
  private _$windowOptions: ReplaySubject<WindowOptions> = new ReplaySubject<WindowOptions>();
  protected emit$WindowOptions() {
    this._$windowOptions.next(this.windowOptions);
  }
  get $windowOptions() {
    return this._$windowOptions;
  }

  private configWindowOptions() {
    this.checkWindowOptions();
    window.addEventListener('resize', event => this.checkWindowOptions());
  }
  protected checkWindowOptions() {
    const windowWidth = window.innerWidth;
    this.windowOptions = {
      ...this.windowOptions,
      windowWidth: windowWidth,
      xl: windowWidth >= this.constants.mediaQueries.xl,
      lg: windowWidth >= this.constants.mediaQueries.lg,
      md: windowWidth >= this.constants.mediaQueries.md,
      sm: windowWidth >= this.constants.mediaQueries.sm
    };
    // console.log(this.windowOptions);

    ['xl', 'lg', 'md', 'sm'].forEach(_class => {
      if (this.windowOptions[_class]) {
        this.bodyElm.classList.add(_class);
      } else {
        this.bodyElm.classList.remove(_class);
      }
    });
    this.emit$WindowOptions();
  }

  /**
   * Page Title
   * @param newTitle Title to be set
   */
  private lastPageTitle;
  setTitle(newTitle?: string) {
    if (newTitle) this.lastPageTitle = newTitle;
    else newTitle = this.lastPageTitle;
    this.translate.get(newTitle).subscribe((result: string) => {
      this.titleService.setTitle(`${result} - ${this.siteName}`);
    });
  }

  /**
   * Notify
   * @param type 'warn' | 'alert' | 'error' | 'info' | 'success'
   * @param title
   * @param content
   * @param options
   */
  notify(type, title, content = '', options?: NotificationsOptions) {
    const result = this.translate.instant([content, title]);
    return this.notificationService.create(result[title], result[content], type, this.getNotificationOptions(options));
  }
  error(title, content = '', options?: NotificationsOptions) {
    const result = this.translate.instant([content, title]);
    return this.notificationService.error(result[title], result[content], this.getNotificationOptions(options));
  }
  success(title, content = '', options?: NotificationsOptions) {
    const result = this.translate.instant([content, title]);
    return this.notificationService.success(result[title], result[content], this.getNotificationOptions(options));
  }

  protected getNotificationOptions(options?: NotificationsOptions): any {
    if (options) {
      if (options.clickable) {
        return {
          timeOut: 3000,
          showProgressBar: true,
          pauseOnHover: true,
          clickToClose: true
        };
      }
      return undefined;
    }
    return undefined;
  }
}
