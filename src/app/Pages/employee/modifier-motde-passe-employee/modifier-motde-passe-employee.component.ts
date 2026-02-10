import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from 'src/app/Model/users/user';
import { UsersService } from 'src/app/Services/users/users.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-modifier-motde-passe-employee',
  templateUrl: './modifier-motde-passe-employee.component.html',
  styleUrls: ['./modifier-motde-passe-employee.component.css']
})
export class ModifierMotdePasseEmployeeComponent implements OnInit {
  user = new User();
  id: any;
  currentPassword: string = '';
  newPassword: string = '';
  confirmPassword: string = '';

  showCurrentPassword: boolean = false;
  showNewPassword: boolean = false;
  showConfirmPassword: boolean = false;
  constructor(private Users: UsersService, private route: Router, private snack: MatSnackBar, private router: ActivatedRoute) { }


  ngOnInit(): void {

    this.id = localStorage.getItem('id');

    console.log(this.id);
  }
  updatePassword() {
    if (!this.currentPassword) {
      this.snack.open('Ancien mot de passe requis', '', { duration: 3000 });
      return;
    }
    if (!this.newPassword) {
      this.snack.open('Nouveau mot de passe requis', '', { duration: 3000 });
      return;
    }
    if (this.newPassword.length < 6) {
      this.snack.open('Le mot de passe doit avoir au moins 6 caractères', '', { duration: 3000 });
      return;
    }
    if (!this.confirmPassword) {
      this.snack.open('Veuillez confirmer le mot de passe', '', { duration: 3000 });
      return;
    }
    const data = { current_password: this.currentPassword, new_password: this.newPassword, password_confirm: this.confirmPassword }
    this.Users.updatePassword1(this.id, data).subscribe(
      res => {
        console.log(res)
        Swal.fire('Succes !!', 'password Updated', 'success').then((e) => {
          this.route.navigate(['/employee'])
        })
      }, (error) => {
        console.log('Error')
        this.snack.open(error.error.error, '', {
          duration: 3000
        })
        console.log(error.error.error)
      }


    )
  }

  close() {
    this.route.navigate(['/employee']);
  }

  logout() {
    this.Users.logout().subscribe(
      () => {
        localStorage.clear();
        this.Users.loginstatussubject.next(false);
        this.route.navigate(['login']);
      }, (error) => {
        console.log(error)
      }
    )

  }
}
