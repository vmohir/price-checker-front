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
    const user = {
      email: femail,
      password: fpassword
    };
    return this.http
      .post<any>('http://localhost:8000/api/user/login', user)
      .pipe(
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
    return this.http.post<any>('http://localhost:8000/api/user/register', user);
  }

  logout() {
    localStorage.clear();
  }

  getBearerToken() {
    return this.token.accessToken;
  }
}
