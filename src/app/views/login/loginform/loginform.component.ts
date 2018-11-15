import { Component, OnInit } from '@angular/core';
import { AuthService } from '@app/services/auth.service';
import { Router } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-loginform',
  templateUrl: './loginform.component.html',
  styleUrls: ['./loginform.component.scss']
})
export class LoginformComponent implements OnInit {
  email = this.fb.control('', [Validators.required, Validators.email]);
  password = this.fb.control('', [Validators.required, Validators.minLength(6)]);
  registerForm = this.fb.group({
    email: this.email,
    password: this.password
  });
  hide = true;
  emailErrorMessage() {
    return this.email.hasError('required') ? '' : this.email.hasError('email') ? 'Not a valid email' : '';
  }
  passwordErrorMessage() {
    return this.password.hasError('required') ? '' : this.password.invalid ? 'Weak Password' : '';
  }
  onSubmit(): void {
    if (!this.registerForm.invalid) {
      this.authService.login(this.email.value, this.password.value).subscribe(
        data => {
          // console.log('sent!');
          this.router.navigate(['/']);
        },
        error => console.error(error)
      );
    }
  }
  ngOnInit() {}
  constructor(private authService: AuthService, private fb: FormBuilder, private router: Router) {}
}
