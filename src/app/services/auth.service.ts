import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { TokenService } from './token.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private http: HttpClient, private token: TokenService) {}

  login(user) {
    console.log(user);
    return this.http.post<any>('http://localhost:8000/api/user/login', user).pipe(
      map(usertoken => {
        if (usertoken && usertoken.token) {
          this.token.accessToken = usertoken.token;
          // this.token.refreshToken = usertoken.refreshToken;
        }
        return usertoken;
      })
    );
  }
  register(user) {
    // console.log(user);
    return this.http.post('http://localhost:8000/api/user/register', user);
  }

  logout() {
    localStorage.clear();
  }

  getBearerToken() {
    this.token.accessToken;
  }
}
