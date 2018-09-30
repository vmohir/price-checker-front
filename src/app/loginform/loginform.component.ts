import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { NotificationsService } from 'angular2-notifications';

@Component({
  selector: 'app-loginform',
  templateUrl: './loginform.component.html',
  styleUrls: ['./loginform.component.scss']
})
export class LoginformComponent implements OnInit {
  email = new FormControl('', [Validators.required, Validators.email]);
  password = new FormControl('', [
    Validators.required,
    Validators.minLength(6)
  ]);
  registerForm = this.fb.group({
    email: this.email,
    password: this.password
  });
  hide = true;
  emailErrorMessage() {
    return this.email.hasError('required')
      ? ''
      : this.email.hasError('email')
        ? 'Not a valid email'
        : '';
  }
  passwordErrorMessage() {
    return this.password.hasError('required')
      ? ''
      : this.password.invalid
        ? 'Weak Password'
        : '';
  }
  onSubmit(): void {
    if (!this.registerForm.invalid) {
      this.authService.login(this.email.value, this.password.value).subscribe(
        data => {
          console.log('sent!');
          this.router.navigate(['./dashboard']);
        },
        error => console.error(error)
      );
    }
  }
  ngOnInit() {}
  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    private notif: NotificationsService,
    private router: Router
  ) {}
}
