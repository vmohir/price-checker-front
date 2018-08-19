import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private http: HttpClient) {}

  login(femail, fpassword) {

    return this.http
      .post<any>('http://localhost:8000/api/user/login', {
        email: femail,
        password: fpassword
      })
      .pipe(
        map(usertoken => {
          if (usertoken && usertoken.token) {
            localStorage.setItem('currentUser', JSON.stringify(usertoken));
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
    localStorage.removeItem('currentUser');
  }
}
