import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) {
    
  }

  login(user) {
    console.log(user);
    this.http.post("http://localhost:8000/api/user/login", user)
      .subscribe((data: any) => {
        console.log(data);
      });
  }  
}
