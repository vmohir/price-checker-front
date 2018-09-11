import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { NotificationsService } from 'angular2-notifications';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {
  name = new FormControl('', [Validators.required]);
  email = new FormControl('', [Validators.required, Validators.email]);
  password = new FormControl('', [
    Validators.required,
    Validators.minLength(6)
  ]);
  registerForm = this.fb.group({
    thisname: this.name,
    thisemail: this.email,
    thispassword: this.password
  });
  hide = true;
  emailErrorMessage() {
    return this.email.hasError('required')
      ? 'Email is Required'
      : this.email.hasError('email')
        ? 'Not a valid email'
        : '';
  }
  passwordErrorMessage() {
    return this.password.hasError('required')
      ? 'Password is Required'
      : this.password.invalid
        ? 'Weak Password'
        : '';
  }
  onSubmit(): void {
    if (!this.registerForm.invalid) {
      this.authService
        .register(this.name.value, this.email.value, this.password.value)
        .subscribe(
          data => {
            this.authService
              .login(this.email.value, this.password.value)
              .subscribe(data2 => {
                console.log(this.registerForm.value);
                this.router.navigate(['./dashboard']);
              });
          },
          error => console.error(error)
        );
    }
  }
  ngOnInit() {}
  constructor(
    private router: Router,
    private authService: AuthService,
    private fb: FormBuilder,
    private notif: NotificationsService
  ) {}
}
