import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from 'src/app/Model/users/user';
import { UsersService } from 'src/app/Services/users/users.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-verif-email',
  templateUrl: './verif-email.component.html',
  styleUrls: ['./verif-email.component.css']
})
export class VerifEmailComponent implements OnInit {
  constructor(private user: UsersService, private route: ActivatedRoute, private router: Router, private snack: MatSnackBar) { }
  id: any
  users = new User()
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.id = params.get('id');
    });
  }
  VerifEmail() {

    this.user.VerifEmail(this.id).subscribe((response) => {
      console.log(response);
      Swal.fire('Succès', 'Maintenant, vous avez accès pour vous connecter !', 'success').then(() => {
        this.router.navigate(['login']);
      });

    }, (error) => {
      console.log(error)
      this.snack.open(error.error.error, '', {
        duration: 3000
      })
      console.log(error.error.error)

    }
    );
  }

}
