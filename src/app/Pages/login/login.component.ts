import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { User } from 'src/app/Model/users/user';
import { UsersService } from 'src/app/Services/users/users.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  constructor(private auths: UsersService, private snack: MatSnackBar, private router: Router) { }
  x = localStorage.getItem('role');
  user = new User()
  ngOnInit(): void {
    // if ((this.x == 'admin' && this.auths.IsLoggedIn()) || (this.x === '**' && this.auths.IsLoggedIn())) {
    //   this.router.navigate(['admin']);
    // } else if ((this.x == 'employee' && this.auths.IsLoggedIn()) || (this.x === '**' && this.auths.IsLoggedIn())) {
    //   this.router.navigate(['employee']);
    // }
    const role = this.auths.getRole();
    if (this.auths.IsLoggedIn()) {
      if (role === 'admin') {
        this.router.navigate(['/admin']);
      } else if (role === 'employee') {
        this.router.navigate(['/employee']);
      }
    }

  }
  Login() {
    if (this.user.email == '' || this.user.email == null) {
      this.snack.open('Email est obligatoire', '', {
        duration: 3000
      })
      return;
    }
    if (this.user.password == '' || this.user.password == null) {
      this.snack.open('Mot de passe est obligatoire', '', {
        duration: 3000
      })
      return;
    }
    this.auths.login(this.user).subscribe(
      (data: any) => {
        this.auths.SetToken(data.token);
        this.auths.setUser(data.user);
        this.auths.setRole(data.user.role);
        console.log(data.user.role);
        this.auths.loginstatussubject.next(true)

        if (data.role == 'admin') {
          this.router.navigate(['/admin']);
        }
        else if (data.role === 'employee') {
          if (data.first_login) {
            this.router.navigate([`/employee/updatePassword/${data.user.id}`]);
          } else {
            this.router.navigate(['/employee']);
          }
        }
        else {
          this.auths.logout()
        }
      }
      , (error) => {
        console.log(error)
        this.snack.open(error.error.error, '', {
          duration: 3000
        })
        console.log(error.error.error)

      }
    )
  }


}
