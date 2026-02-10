import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from 'src/app/Model/users/user';
import { UsersService } from 'src/app/Services/users/users.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-modifier-profil-employee',
  templateUrl: './modifier-profil-employee.component.html',
  styleUrls: ['./modifier-profil-employee.component.css']
})
export class ModifierProfilEmployeeComponent implements OnInit {

  constructor(private users: UsersService, private route: ActivatedRoute, private router: Router, private snack: MatSnackBar) { }
  user = new User()
  data: any = []
  id: any
  file: any
  img: any;
  url = "http://127.0.0.1:8000"
  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    console.log(this.id)
    this.users.getUserByid(this.id).subscribe(
      (res: any) => {
        this.data = res
        console.log(this.data)
        this.img = this.url + this.data.photo
        console.log(this.data)
      })
  }
  updateUser() {
    let formData = new FormData();
    if (this.file) {
      formData.append('photo', this.file, this.file.name)
    }
    console.log(this.data.cin)
    formData.append('nom', this.data.nom);
    formData.append('prenom', this.data.prenom);
    formData.append('email', this.data.email);
    formData.append('nationalite', this.data.nationalite);
    formData.append('_method', 'PUT')
    this.users.updateUser(this.id, formData).subscribe(
      (data: any) => {
        console.log(data)
        this.users.setUser(data.user);
        Swal.fire('Succes !!', 'User Updated', 'success').then((e) => {
          this.router.navigate(['/employee/profile'])
        })
      }, (error) => {

        console.log(Object.values(error.error.error)[0])
        const erors = Object.values(error.error.error)[0]
        console.log(error);
        this.snack.open(erors + '', '', {
          duration: 3000
        })
      }
    )
  }
  close() {
    this.router.navigate(['/employee/profile'])

  }
  uploadImage(event: any) {
    this.file = event.target.files[0];
    console.log(this.file);
    const reader = new FileReader();
    reader.readAsDataURL(this.file);
    reader.onload = function (this: any) {
      this.img = reader.result as string
    }.bind(this)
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
