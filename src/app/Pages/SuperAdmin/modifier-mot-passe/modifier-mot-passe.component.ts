import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { User } from 'src/app/Model/users/user';
import { UsersService } from 'src/app/Services/users/users.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-modifier-mot-passe',
  templateUrl: './modifier-mot-passe.component.html',
  styleUrls: ['./modifier-mot-passe.component.css']
})
export class ModifierMotPasseComponent implements OnInit {
  user = new User()
  id: any
  currentPassword: string = '';
  newPassword: string = '';
  confirmPassword: string = '';
  showCurrentPassword = false;
  showNewPassword = false;
  showConfirmPassword = false;
  IsLoggedIn = false;



  constructor(
    private Users: UsersService,
    private route: Router,
    private snack: MatSnackBar,
    private auths: UsersService
  ) { }

  ngOnInit(): void {
    // this.IsLoggedIn = this.auths.IsLoggedIn();
    // this.user = this.auths.getUser();
    // this.auths.loginstatussubject.asObservable().subscribe(() => {
    //   this.IsLoggedIn = this.auths.IsLoggedIn();
    //   this.user = this.auths.getUser();
    // })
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

    const data = {
      current_password: this.currentPassword,
      new_password: this.newPassword,
      password_confirm: this.confirmPassword
    };

    this.Users.updatePassword1(this.id, data).subscribe(
      (data) => {
        Swal.fire('Succès', 'Mot de passe modifié avec succès', 'success').then(() => {
          this.route.navigate(['/admin']);
          console.log(data)
        });
      },
      error => {
        this.snack.open(error.error.error, '', { duration: 3000 });
      }
    );
  }

  close() {
    this.route.navigate(['/admin']);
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
}
