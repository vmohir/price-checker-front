import { AppInjector } from '@app/app-injector';
import { IElement } from '@app/restangular';
import { RESTANGULAR_AUTH } from '@app/restangular.config';
import { AuthService } from './auth.service';

export class ParentService {
  protected auth: AuthService;
  //   protected userService: UserService;
  //   protected utilities: UtilityService;
  //   protected calendar: CalendarService;

  private _rest: IElement;
  //   private _restAuth: IElement;

  constructor() {
    this.auth = AppInjector.get(AuthService);
    this._rest = AppInjector.get(RESTANGULAR_AUTH);
    // this.calendar = AppInjector.get(CalendarService);
    // this.userService = AppInjector.get(UserService);
    // this.utilities = AppInjector.get(UtilityService);
    // this._restAuth = AppInjector.get(RESTANGULAR_AUTH);
  }

  protected get rest(): IElement {
    return this._rest;
  }
  protected get restApi(): IElement {
    return this._rest.one('api');
  }
}
