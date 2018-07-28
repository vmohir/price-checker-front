import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private http: HttpClient) {}

  login(user) {
    console.log(user);
    return this.http.post('http://localhost:8000/api/user/login', user);
  }
}
