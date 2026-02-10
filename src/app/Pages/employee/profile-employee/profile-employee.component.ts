import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'src/app/Model/users/user';
import { UsersService } from 'src/app/Services/users/users.service';

@Component({
  selector: 'app-profile-employee',
  templateUrl: './profile-employee.component.html',
  styleUrls: ['./profile-employee.component.css']
})
export class ProfileEmployeeComponent implements OnInit {

  user = new User()
  id: any
  Array: any = []
  imageDirectoryPath: any = 'http://127.0.0.1:8000';
  constructor(private auths: UsersService, private router: Router) { }

  ngOnInit(): void {
    this.user = this.auths.getUser();
    this.id = localStorage.getItem('id');
  }
  logout() {
    this.auths.logout().subscribe(
      () => {
        localStorage.clear();
        this.auths.loginstatussubject.next(false);
        this.router.navigate(['login']);
      }, (error) => {
        console.log(error)
      }
    )
  }
  goToModifierProfil() {
    this.router.navigate(['/employee/ModifierProfile', this.user.id]);

  }
  ouvrirPdf(x: any) {
    window.open(this.imageDirectoryPath + x, '_blank');
  }

}
