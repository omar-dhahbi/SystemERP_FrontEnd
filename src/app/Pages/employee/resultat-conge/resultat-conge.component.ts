import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from 'src/app/Model/users/user';
import { CongesService } from 'src/app/Services/Conges/conges.service';
import { UsersService } from 'src/app/Services/users/users.service';

@Component({
  selector: 'app-resultat-conge',
  templateUrl: './resultat-conge.component.html',
  styleUrls: ['./resultat-conge.component.css']
})
export class ResultatCongeComponent implements OnInit {
  constructor(private conge: CongesService, private route: ActivatedRoute, private router: Router, private users: UsersService) { }

  id: any
  Array: any = []
  user = new User()
  ngOnInit(): void {
    this.user.nom = this.users.getUser().nom;
    this.user.prenom = this.users.getUser().prenom;
    this.user.nb_jour_conge = this.users.getUser().nb_jour_conge;
    this.id = localStorage.getItem('id');
    this.conge.getResultByUserId(this.id).subscribe(
      (res: any) => {
        this.Array = res.conges;
        console.log(res)
      }
    )
  }
  logout() {
    this.users.logout().subscribe(
      () => {
        localStorage.clear();
        this.users.loginstatussubject.next(false);
        this.router.navigate(['login']);
      }, (error) => {
        console.log(error)
      }
    )


  }
}
