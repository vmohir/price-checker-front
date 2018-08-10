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
          localStorage.setItem('currentUser', JSON.stringify(usertoken));
        }
        return usertoken;
      })
    );
  }
  register(user) {
    console.log(user);
    return this.http.post('http://localhost:8000/api/user/register', user);
  }

  logout() {
    localStorage.removeItem('currentUser');
  }

  getBearerToken() {
    this.token.accessToken;
  }
}
