import { User } from 'src/app/Model/users/user';
import { Component, OnInit } from '@angular/core';
import { UsersService } from 'src/app/Services/users/users.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidbar',
  templateUrl: './sidbar.component.html',
  styleUrls: ['./sidbar.component.css']
})
export class SidbarComponent implements OnInit {
  user = new User()
  id: any
  Array: any = []
  imageDirectoryPath: any = 'http://127.0.0.1:8000/public';

  constructor(private auths: UsersService, private route: Router) { }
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
