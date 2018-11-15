import { Injectable, Inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { TokenService } from './token.service';
import { RESTANGULAR_OAUTH } from '@app/restangular.config';
import { IElement } from '@app/restangular';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(
    private http: HttpClient,
    private token: TokenService,
    @Inject(RESTANGULAR_OAUTH) private restOAuth: IElement,
    private router: Router
  ) {}

  login(femail, fpassword) {
    const user = {
      email: femail,
      password: fpassword
    };
    return this.http.post<any>('http://165.227.76.158:8000/api/user/login', user).pipe(
      map(usertoken => {
        if (usertoken && usertoken.data.token) {
          this.token.accessToken = usertoken.data.token;
          // this.token.refreshToken = usertoken.refreshToken;
        }
        return usertoken;
      })
    );
  }
  register(fname, femail, fpassword) {
    const user = {
      name: fname,
      email: femail,
      password: fpassword
    };
    return this.http.post<any>('http://165.227.76.158:8000/api/user/register', user);
  }

  logout() {
    this.token.logout();
    this.router.navigate(['/login']);
  }

  getBearerToken() {
    return this.token.accessToken;
  }

  requestsPendingRefreshToken = [];
  refreshingToken: boolean;
  refreshToken() {
    this.refreshingToken = true;
    return this.restOAuth
      .one('api/user/token')
      .post(
        '',
        null,
        { grant_type: 'refresh_token', refresh_token: this.token.refreshToken },
        {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      )
      .pipe(
        map(result => {
          this.repeatPendingRequests();
          this.refreshingToken = false;
          return result;
        })
      );
  }
  private repeatPendingRequests() {
    this.requestsPendingRefreshToken.forEach(pr => {
      const { response, subject, responseHandler } = pr;
      const newHeaders = new HttpHeaders(this.getAuthorizationHeader());
      const newReq = response.request.clone({ headers: newHeaders });
      response.repeatRequest(newReq).subscribe(
        res => responseHandler(res),
        err => {
          // subject.error(err);
          this.logout();
        }
      );
    });
    this.requestsPendingRefreshToken = [];
  }

  getAuthorizationHeader() {
    return { Authorization: `bearer ${this.token.accessToken}` };
  }
}
