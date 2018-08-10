import { Component, OnInit } from '@angular/core';

export type NavMenu = 'login' | 'register';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  current: NavMenu = 'login';

  get showLogin() {
    return this.current === 'login';
  }

  get showRegister() {
    return this.current === 'register';
  }

  toggleForm(form: NavMenu) {
    this.current = form;
  }

  constructor() {}

  ngOnInit() {}
}
