import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { AuthService } from '@app/services/auth.service';
import { Router } from '@angular/router';
export type NavMenu = 'list' | 'test';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  constructor(private authservice: AuthService, private router: Router) {}
  // @Output() nav: EventEmitter<NavMenu> = new EventEmitter<NavMenu>();

  ngOnInit() {}
  logout() {
    this.authservice.logout();
    this.router.navigate(['./login']);
  }
  // listpreview(pr: NavMenu) {
  // this.nav.emit(pr);
  // }
}
