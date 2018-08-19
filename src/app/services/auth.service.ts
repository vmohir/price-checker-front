import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { TokenService } from './token.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private http: HttpClient, private token: TokenService) {}

  login(femail, fpassword) {
    return this.http
      .post<any>('http://localhost:8000/api/user/login', {
        email: femail,
        password: fpassword
      })
      .pipe(
        map(usertoken => {
          if (usertoken && usertoken.token) {
            this.token.accessToken = usertoken.token;
            // this.token.refreshToken = usertoken.refreshToken;
          }
          return usertoken;
        })
      );
  }
  register(fname, femail, fpassword) {
    return this.http.post<any>('http://localhost:8000/api/user/register', {
      name: fname,
      email: femail,
      password: fpassword
    });
  }

  logout() {
    localStorage.clear();
  }

  getBearerToken() {
    return this.token.accessToken;
  }
}
