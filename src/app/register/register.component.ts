import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  Validators
} from '@angular/forms';
import { NotificationsService } from 'angular2-notifications';
import { AuthService } from '../services/auth.service';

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
    name: this.name ,
    email: this.email,
    password: this.password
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
    this.authService
      .register(this.name, this.email, this.password)
      .subscribe(
        data => {
          this.authService
            .login(this.email, this.password )
            .subscribe(data2 => {
              console.log(JSON.stringify(this.registerForm.value));
            });
        },
        error => console.error(error)
      );
  }
  ngOnInit() {}
  constructor(private authService: AuthService, private fb: FormBuilder
  , private notif: NotificationsService) {}
}
