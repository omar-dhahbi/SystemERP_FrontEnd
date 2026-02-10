import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { User } from 'src/app/Model/users/user';
import { UsersService } from 'src/app/Services/users/users.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-inscription',
  templateUrl: './inscription.component.html',
  styleUrls: ['./inscription.component.css']
})
export class InscriptionComponent implements OnInit {
  file!: File;
  contratFile!: File
  user = new User()
  constructor(private auths: UsersService, private snack: MatSnackBar, private route: Router) { }

  IsLoggedIn = false;
  ngOnInit() {
    // this.IsLoggedIn = this.auths.IsLoggedIn();
    // this.auths.loginstatussubject.subscribe(() => {
    //   this.IsLoggedIn = this.auths.IsLoggedIn();
    // })
    // this.user = this.auths.getUser();
  }
  // updateSalaire() {
  //   let prixHeure = 0;
  //   switch (this.user.grade) {
  //     case 'Junior':
  //       prixHeure = 10;
  //       break;
  //     case 'Senior':
  //       prixHeure = 20;
  //       break;
  //     case 'Chef de projet':
  //       prixHeure = 30;
  //       break;
  //   }
  //   this.user.PrixHeure = prixHeure;
  //   // this.user.salaire = prixHeure * this.user.NbHeureParJour * this.user.NbrJour;
  // }
  updatePrixHeure() {
    switch (this.user.grade) {
      case 'Junior':
        this.user.prix_heure = 10;
        break;
      case 'Senior':
        this.user.prix_heure = 30;
        break;
      case 'Chef de projet':
        this.user.prix_heure = 40;
        break;
      default:
        this.user.prix_heure = 0;
    }
  }

  close() {
    this.route.navigate(['admin'])
  }
  signup() {
    let formData = new FormData();
    formData.append('nom', this.user.nom);
    formData.append('prenom', this.user.prenom);
    formData.append('email', this.user.email);
    // formData.append('password', this.user.password)
    // formData.append('password_confirmation', this.user.password_confirmation)
    if (this.file) {
      formData.append('photo', this.user.photo, this.user.photo.name)
    }
    // formData.append('nationalite', this.user.nationalite)
    formData.append('role', 'employee');
    formData.append('grade', this.user.grade);
    formData.append('prix_heure', this.user.prix_heure.toString());
    // formData.append('salaire', this.user.salaire.toString());
    if (this.contratFile) {
      formData.append('Contrat', this.user.Contrat, this.user.Contrat.name);
    }
    this.auths.register(formData).subscribe(
      res => {
        console.log(res)
        Swal.fire('Succes !!', 'Employé ajouté avec succès', 'success').then((e) => {
          this.route.navigate(['admin'])
        })
      }, (error) => {
        console.log(Object.values(error.error.error)[0])
        const erors = Object.values(error.error.error)[0]
        this.snack.open(erors + '', '', {
          duration: 3000
        })
        console.log(error)
      }
    )
  }
  uploadImage(event: any) {
    this.file = event.target.files[0];
    this.user.photo = this.file
    console.log(this.file);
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
  uploadContrat(event: any) {
    this.contratFile = event.target.files[0];
    this.user.Contrat = this.contratFile;
  }


}
