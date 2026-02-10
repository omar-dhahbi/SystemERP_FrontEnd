import { ActivatedRoute, Router } from '@angular/router';
import { UsersService } from './../../../Services/users/users.service';
import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/Model/users/user';

@Component({
  selector: 'app-employeedetails',
  templateUrl: './employeedetails.component.html',
  styleUrls: ['./employeedetails.component.css']
})
export class EmployeedetailsComponent implements OnInit {
  constructor(private users: UsersService, private router: ActivatedRoute, private route: Router,) { }
  id: any
  // imageDirectoryPath: any = 'http://127.0.0.1:8000/';
  imageDirectoryPath: any = 'http://127.0.0.1:8000';
  user = new User()
  detailsUser: any = []
  ngOnInit(): void {
    this.id = this.router.snapshot.params['id'];
    console.log(this.id)
    this.users.getUserByid(this.id).subscribe(
      (data: any) => {
        this.detailsUser = data
        console.log(this.detailsUser);
      }, (error) => {
        console.error(error);
      }
    )
  }
  logout() {
    this.users.logout().subscribe(
      () => {
        localStorage.clear();
        this.users.loginstatussubject.next(false);
        this.route.navigate(['login']);
      }, (error) => {
        console.log(error)
      }
    )
  }
  ouvrirPdf(x: any) {
    window.open(this.imageDirectoryPath + x, '_blank');
  }


}
