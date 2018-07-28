import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  constructor(private authService: AuthService) {}

  ngOnInit() {}

  user = {
    email: '',
    password: ''
  };

  onSubmit(): void {
    this.authService.login(this.user).subscribe(
      data => {
        console.log(data);
      },
      error => console.error(error)
    );
  }
}
