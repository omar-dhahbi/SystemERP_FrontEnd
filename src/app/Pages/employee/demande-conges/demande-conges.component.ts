import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { Conges } from 'src/app/Model/conges/conges';
import { User } from 'src/app/Model/users/user';
import { CongesService } from 'src/app/Services/Conges/conges.service';
import { UsersService } from 'src/app/Services/users/users.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-demande-conges',
  templateUrl: './demande-conges.component.html',
  styleUrls: ['./demande-conges.component.css']
})
export class DemandeCongesComponent implements OnInit {
  tomorrow: Date;

  constructor(private conges: CongesService, private snack: MatSnackBar, private route: Router, private users: UsersService) {
    this.tomorrow = new Date();
    this.tomorrow.setDate(this.tomorrow.getDate() + 1);
  }
  user_id: any;
  user = new User()
  conge = new Conges()
  ngOnInit() {
    this.user_id = this.users.getUser().id;
    this.user.nom = this.users.getUser().nom;
    this.user.prenom = this.users.getUser().prenom;
    // this.user.NbJourConge = this.users.getUser().NbJourConge
  }
  insertData() {
    if (this.conge.CauseConge == '' || this.conge.CauseConge == null) {
      this.snack.open('Cause de congés est obligatoire', '', {
        duration: 3000
      })
      return;
    }
    if (!this.conge.DateDebut) {
      this.snack.open('Date Debut est obligatoire', '', {
        duration: 3000
      })
      return;
    }
    if (!this.conge.DateFin) {
      this.snack.open('Date Fin est obligatoire', '', {
        duration: 3000
      })
      return;
    }
    this.conge.user_id = this.user_id
    this.conges.insertData(this.conge).subscribe(
      (data: any) => {
        Swal.fire('Succes !!', ' conge demande  avec succes', 'success').then((e) => {
          console.log(data)
          this.route.navigate(['/employee/resultat'])
        })
      }, (error) => {
        console.log(error.error.error)
        const erors = error.error.error
        this.snack.open(erors + '', '', {
          duration: 3000
        })
        console.log(error)
      }
    )
  }
  close() {
    this.route.navigate(['/employee'])
  }
  calculateNbrJour() {
    const startDate = new Date(this.conge.DateDebut);
    const endDate = new Date(this.conge.DateFin);
    const timeDifference = Math.abs(endDate.getTime() - startDate.getTime());
    const numberOfDays = Math.ceil(timeDifference / (1000 * 3600 * 24));
    this.conge.NbrJour = numberOfDays;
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
}
