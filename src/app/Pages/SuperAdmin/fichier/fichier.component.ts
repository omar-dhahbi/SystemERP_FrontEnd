import { MatSnackBar } from '@angular/material/snack-bar';
import { Fichier } from './../../../Model/Fichier/fichier';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'src/app/Model/users/user';
import { FileService } from 'src/app/Services/File/file.service';
import { UsersService } from 'src/app/Services/users/users.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-fichier',
  templateUrl: './fichier.component.html',
  styleUrls: ['./fichier.component.css']
})
export class FichierComponent implements OnInit {
  constructor(private fileService: FileService, private route: Router, private auths: UsersService, private snack: MatSnackBar) { }
  file!: File;
  user = new User();
  Fichier = new Fichier();
  downloadUrl: string = '';
  telecharge = false;
  // enable = false;
  loading = false;
  ngOnInit() {

    this.user = this.auths.getUser();
  }
  uploadFile() {
    if (!this.Fichier.OldFihcier) {
      Swal.fire('Erreur', 'Veuillez sélectionner un fichier CSV !', 'error');
      return;
    }

    Swal.fire({
      title: 'Nettoyage du fichier',
      text: 'Voulez-vous nettoyer ce fichier ?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Oui, nettoyer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.loading = true;
        this.telecharge = true;

        const formData = new FormData();
        if (this.file) {
          formData.append('OldFihcier', this.Fichier.OldFihcier, this.Fichier.OldFihcier.name);
        }

        this.fileService.storeData(formData).subscribe(
          () => {
            this.loading = false;
            Swal.fire('Succès', 'Fichier nettoyé avec succès', 'success').then(() => {
              this.route.navigate(['/admin/Fichier']);
            });
          },
          (error) => {
            this.loading = false;
            this.telecharge = false;
            const erors = Object.values(error.error.error)[0];
            this.snack.open(erors + '', '', { duration: 3000 });
          }
        );
      }
    });
  }

  uploadImage(event: any) {
    this.file = event.target.files[0];
    this.Fichier.OldFihcier = this.file
    console.log(this.file);
  }

  close() {
    this.route.navigate(['admin'])
  }
  downloadCleanedFile() {
    window.open(this.downloadUrl, '_blank');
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








