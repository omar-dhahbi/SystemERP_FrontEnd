import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'src/app/Model/users/user';
import { UsersService } from 'src/app/Services/users/users.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  constructor(private auths: UsersService, private route: Router) { }
  user = new User()
  Array: any = [];
  statEmployees!: number;
  time: string = '';

  ngOnInit(): void {
    this.user = this.auths.getUser();
    this.getUsers()
    this.auths.statUser().subscribe(
      (data: any) => {
        this.statEmployees = data.count;
        console.log(data)
      },
      (error) => {
        console.error(error);
      }

    )
    this.updateTime();
    setInterval(() => this.updateTime(), 1000); // Mise à jour chaque seconde


  }
  logout() {

    this.auths.logout().subscribe(
      () => {
        localStorage.clear();
        this.auths.loginstatussubject.next(false);
        this.route.navigate(['login']);
      }, (error) => {
        console.log(error)
      }
    )
  }
  getUsers() {
    this.auths.getData().subscribe(
      (data: any) => {
        console.log(data);
        this.Array = data;
      },
      (error) => {
        console.error(error);
      }
    );
  }
  detail(id: number) {
    this.route.navigate(['/admin/employee', id]);
  }
  // getStatEmployee() {
  //   this.auths.statUser().subscribe(
  //     (data: any) => {
  //       this.statEmployees = data.count;
  //       console.log(data)
  //     },
  //     (error) => {
  //       console.error(error);
  //     }

  //   )
  // }
  updateTime() {
    const now = new Date();
    this.time = now.toLocaleTimeString(); // format HH:MM:SS
  }


}
