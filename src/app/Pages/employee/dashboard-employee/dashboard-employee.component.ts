import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { CalendarOptions } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { JourFeriersService } from 'src/app/Services/jour_feriers/jour-feriers.service';
import { UsersService } from 'src/app/Services/users/users.service';
import { JourFeriers } from 'src/app/Model/jour_feriers/jour-feriers';
import { User } from 'src/app/Model/users/user';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-dashboard-employee',
  templateUrl: './dashboard-employee.component.html',
  styleUrls: ['./dashboard-employee.component.css']
})
export class DashboardEmployeeComponent implements OnInit {
  constructor(private auths: UsersService, private route: Router, private snack: MatSnackBar) { }
  user = new User();
  time: string = '';

  ouvrirDisabled = false;
  fermerDisabled = true;
  ngOnInit(): void {
    this.updateTime();

    setInterval(() => this.updateTime(), 1000); // Mise à jour chaque seconde

  }
  ouvrirSession() {
    Swal.fire({
      title: 'Confirmation',
      text: 'Est-ce que tu veux ouvrir la session ?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Oui, ouvrir',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.auths.ouvrirSeassion().subscribe(
          () => {
            this.ouvrirDisabled = true;
            this.fermerDisabled = false;
            this.snack.open('Session ouverte', '', {
              duration: 3000
            })

          },
          (error) => {

            console.log(error)

          }
        );
      }
    });

  }
  fermerSession() {
    Swal.fire({
      title: 'Confirmation',
      text: 'Est-ce que tu veux fermer la session ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, fermer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.auths.fermerSession().subscribe(
          () => {
            this.ouvrirDisabled = true;
            this.fermerDisabled = true;
            this.snack.open('Session fermée', '', {
              duration: 3000
            })
          },
          (error) => {

            console.log(error)

          }
        );
      }
    });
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
  updateTime() {
    const now = new Date();
    this.time = now.toLocaleTimeString(); // format HH:MM:SS
  }
}









