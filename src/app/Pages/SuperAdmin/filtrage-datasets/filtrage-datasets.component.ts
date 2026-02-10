import { UsersService } from 'src/app/Services/users/users.service';
import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { User } from 'src/app/Model/users/user';
import { FileService } from 'src/app/Services/File/file.service';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-filtrage-datasets',
  templateUrl: './filtrage-datasets.component.html',
  styleUrls: ['./filtrage-datasets.component.css']
})
export class FiltrageDatasetsComponent implements OnInit {
  constructor(private dataset: FileService, private auths: UsersService, private route: Router, private snack: MatSnackBar) { }
  user = new User();
  Array: any = []
  url: any = 'http://127.0.0.1:8000';
  ngOnInit(): void {
    this.getData();
  }
  getData() {
    this.dataset.getData().subscribe(
      (data: any) => {
        this.Array = data
        console.log(data);
      }, (error) => {
        console.log(error)
      }
    )
  }
  ouvriroldfichier(x: any) {
    window.open(this.url + x, '_blank');
  }
  ouvrirnewfichier(x: any) {
    window.open(this.url + x, '_blank');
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
  deletedata(id: number, i: number) {
    Swal.fire({
      icon: 'warning',
      title: 'Supprimer ce dataset ?',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer'
    }).then((result) => {
      if (result.isConfirmed) {
        this.dataset.deletData(id).subscribe(
          (data) => {
            this.Array.splice(i, 1);
            console.log(data);
            this.snack.open('datasets supprimer', '', {
              duration: 3000
            });
          }, (error) => {
            Swal.fire('Erreur', 'Erreur de suppression', 'error');
            this.snack.open(error.error.error, '', {
              duration: 3000
            });

            console.log(error)
          }
        )

      }
    })
  }
  ajouterDataset() {
    this.route.navigate(['/admin/netoyage']);
  }

}
