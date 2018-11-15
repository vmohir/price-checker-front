import { IProvider, IResponse } from '@app/restangular';
import { InjectionToken } from '@angular/core';
import { Restangular } from 'ngx-restangular';
import { AuthService } from './services/auth.service';
import { switchMap } from 'rxjs/operators';
import { HttpHeaders } from '@angular/common/http';

export function RestangularConfigFactory(provider, authService) {
  const RestangularProvider = provider as IProvider;
  RestangularProvider.setBaseUrl('http://165.227.76.158:8000/');
  RestangularProvider.setPlainByDefault(true);
}

export const RESTANGULAR_AUTH = new InjectionToken<any>('RestangularAuth');
export function RestangularAuthFactory(restangular: Restangular, authService: AuthService) {
  return restangular.withConfig(provider => {
    const RestangularProvider = provider as IProvider;

    RestangularProvider.addFullRequestInterceptor((element, operation, path, url, headers, params) => {
      const bearerToken = authService.getBearerToken();
      return {
        headers: Object.assign({}, headers, {
          Authorization: `Bearer ${bearerToken}`
        })
      };
    });

    RestangularProvider.addErrorInterceptor((response, subject, responseHandler) => {
      generalErrorHandler(response, subject, responseHandler, authService);
    });
  });
}

const generalErrorHandler = (response, subject, responseHandler, authService: AuthService) => {
  const refreshToken = function() {
    return authService.refreshToken();
  };

  if (response.status === 401) {
    if (authService.refreshingToken) {
      authService.requestsPendingRefreshToken.push({ response, subject, responseHandler });
    } else {
      refreshToken()
        .pipe(
          switchMap<any, IResponse>(refreshedAccesstokenResponse => {
            const newHeaders = new HttpHeaders(authService.getAuthorizationHeader());
            const newReq = response.request.clone({ headers: newHeaders });
            return response.repeatRequest(newReq);
          })
        )
        .subscribe(
          res => responseHandler(res),
          err => {
            // subject.error(err);
            authService.logout();
          }
        );
    }
    return false; // error handled
  }
  console.error('ERROR:', response);
  return true; // error not handled
};

export const RESTANGULAR_OAUTH = new InjectionToken<any>('RestangularOAuth');
export function RestangularOAuthFactory(restangular: Restangular) {
  return restangular.withConfig(provider => {
    const RestangularProvider = provider as IProvider;
    RestangularProvider.setBaseUrl('http://165.227.76.158:8000/');
    RestangularProvider.addErrorInterceptor((response, subject, responseHandler) => {
      console.error('ERROR:', response);
    });
  });
}
