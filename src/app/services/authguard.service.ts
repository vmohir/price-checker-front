import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';

import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from './auth.service';
import { TokenService } from './token.service';

@Injectable({
  providedIn: 'root'
})
export class AuthguardService implements CanActivate {
  constructor(private router: Router, private token: TokenService) {}
  canActivate() {
    if (this.token.accessToken) {
      return true;
    }

    this.router.navigate(['/login']);
    return false;
  }
}
