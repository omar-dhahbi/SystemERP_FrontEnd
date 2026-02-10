import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { User } from 'src/app/Model/users/user';
import { CongesService } from 'src/app/Services/Conges/conges.service';
import { UsersService } from 'src/app/Services/users/users.service';

@Component({
  selector: 'app-conges',
  templateUrl: './conges.component.html',
  styleUrls: ['./conges.component.css']
})
export class CongesComponent implements OnInit {


  tabConge: any = [];
  constructor(private auths: UsersService, private snack: MatSnackBar, private route: Router, private conge: CongesService) { }
  user = new User()
  ngOnInit(): void {
    this.buttonTab('attente')
  }
  button1 = "nav-link active";
  button2 = "nav-link";
  button3 = "nav-link";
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
  getCongeAccepter() {
    this.conge.getCongéAccepted().subscribe(
      (data: any) => {
        this.tabConge = data
        console.log(data)
      },
      (error) => {
        console.log(error)
      }

    )
  }
  buttonTab(statut: string) {
    if (statut == 'attente') {
      this.getCongeAttente();
      this.button1 = "nav-link active";
      this.button2 = "nav-link";
      this.button3 = "nav-link";

    }
    if (statut == 'accepter') {
      this.getCongeAccepter();
      this.button1 = "nav-link ";
      this.button2 = "nav-link active";
      this.button3 = "nav-link";

    }

    if (statut == 'refuser') {
      this.getCongeRefuser();
      this.button1 = "nav-link ";
      this.button2 = "nav-link ";
      this.button3 = "nav-link active";

    }
  }
  getCongeRefuser() {
    this.conge.getCongéNotAccepted().subscribe(
      (data: any) => {
        this.tabConge = data;
      },
      (error) => {
        console.log(error)
      }
    )
  }
  getCongeAttente() {
    console.log(this.conge)
    this.conge.getCongéAttente().subscribe(
      (data: any) => {
        this.tabConge = data;
      },
      (error) => {
        console.log(error)
      }
    )
  }
  accepter(id: number) {
    this.conge.AcceptCongé(id).subscribe(
      data => {
        console.log(data)
        window.location.reload();
      }, (error) => {
        console.log(Object.values(error.error.error)[0])
        const erors = Object.values(error.error.error)[0]
        console.log('Error')
        console.log(error);
        this.snack.open(erors + '', '', {
          duration: 3000
        })
      }
    )
  }
  refuser(id: number) {
    this.conge.refuseCongé(id).subscribe(
      data => {
        console.log(data)
        window.location.reload();
      }, (error) => {
        console.log(error)
        console.log(Object.values(error.error.error)[0])
        const erors = Object.values(error.error.error)[0]
        console.log('Error')
        console.log(error);
        this.snack.open(erors + '', '', {
          duration: 3000
        })
      }
    )
  }

}
