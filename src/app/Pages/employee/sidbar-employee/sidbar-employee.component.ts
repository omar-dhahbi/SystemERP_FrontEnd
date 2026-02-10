import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'src/app/Model/users/user';
import { UsersService } from 'src/app/Services/users/users.service';

@Component({
  selector: 'app-sidbar-employee',
  templateUrl: './sidbar-employee.component.html',
  styleUrls: ['./sidbar-employee.component.css']
})
export class SidbarEmployeeComponent implements OnInit {
  constructor(private auths: UsersService, private route: Router) { }
  isCongeOpen: boolean = false;

  user = new User()

  ngOnInit(): void {
    this.user = this.auths.getUser();
  }
  logout() {
    this.auths.logout();
    this.auths.loginstatussubject.next(false);
    this.route.navigate(['login']);
  }
  isSidebarOpen = false;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

}
