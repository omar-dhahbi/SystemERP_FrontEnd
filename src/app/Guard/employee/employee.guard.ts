import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanActivateFn, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { UsersService } from 'src/app/Services/users/users.service';
@Injectable({
  providedIn: 'root'
})

export class employeeGuard implements CanActivate {
  constructor(private route: Router, private auths: UsersService) { }
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    if (localStorage.getItem('role') == 'employee' && this.auths.IsLoggedIn()) {
      return true;
    }
    else {
      this.route.navigate(['login']);
      return false
    }
  }

}

