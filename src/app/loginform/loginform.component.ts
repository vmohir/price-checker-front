import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-loginform',
  templateUrl: './loginform.component.html',
  styleUrls: ['./loginform.component.scss']
})
export class LoginformComponent implements OnInit {
  user = {
    email: '',
    password: ''
  };

  constructor(private authService: AuthService) {}

  ngOnInit() {}
  onSubmit(): void {
    this.authService.login(this.user).subscribe(
      data => {
        console.log(data);
      },
      error => console.error(error)
    );
  }
}
