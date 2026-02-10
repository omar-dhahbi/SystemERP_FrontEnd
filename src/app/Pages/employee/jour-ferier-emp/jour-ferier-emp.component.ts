import { Component, OnInit } from '@angular/core';
import { JourFeriersService } from 'src/app/Services/jour_feriers/jour-feriers.service';
import { JourFeriers } from 'src/app/Model/jour_feriers/jour-feriers';
import { Router } from '@angular/router';
import { UsersService } from 'src/app/Services/users/users.service';
import { User } from 'src/app/Model/users/user';
import { CalendarOptions } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
@Component({
  selector: 'app-jour-ferier-emp',
  templateUrl: './jour-ferier-emp.component.html',
  styleUrls: ['./jour-ferier-emp.component.css']
})
export class JourFerierEmpComponent implements OnInit {
  paysSelectionne: string | null = null;
  user = new User();
  calendrierOptions!: CalendarOptions;
  calendarEvents: any[] = [];
  jourFerie = new JourFeriers();
  constructor(
    private jourFeriersService: JourFeriersService,
    private users: UsersService,
    private router: Router
  ) { }
  ngOnInit(): void {
  }
  selectedCountry: any = null;
  showDropdown: boolean = false;

  countries = [
    { name: 'Tunisie', img: '/assets/tunisie.png' },
    { name: 'Brésil', img: '/assets/bresil.png' }
  ];
  calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin, interactionPlugin],
    initialView: 'dayGridMonth',


    events: this.calendarEvents
  };
  selectCountry(country: any) {
    this.selectedCountry = country;
    this.showDropdown = false;
    this.loadFeriers();
  }
  loadFeriers(): void {
    if (this.selectedCountry) {
      this.jourFeriersService.getAllData(this.selectedCountry.name).subscribe(
        (data: any) => {
          this.calendarEvents = data.map((item: JourFeriers) => ({
            title: item.Title,
            start: item.date,
            allDay: true,
            backgroundColor: 'red',
            borderColor: 'red',
            textColor: 'white'
          }));
          this.updateCalendarOptions();
        },
        (error) => {
          console.error(error);
        }
      );
    }
  }
  updateCalendarOptions() {
    this.calendarOptions = {
      ...this.calendarOptions,
      events: this.calendarEvents
    };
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
